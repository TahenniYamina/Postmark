'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  X,
  Check,
  Loader2,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Input, { Textarea, Select } from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { EVENT_TYPES, FONT_PAIRS, FRAME_STYLES } from '@/types/database';

const steps = ['Event Details', 'Upload Photos', 'Brand & Generate'];

export default function NewEventPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [photos, setPhotos] = useState<{ file: File; preview: string; progress: number }[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState({
    name: '',
    date: '',
    location: '',
    eventType: 'Conference',
    notes: '',
    brandKitMode: 'custom' as 'saved' | 'custom',
    primaryColor: '#6C22E6',
    secondaryColor: '#1A1AFF',
    accentColor: '#8B5CF6',
    fontPairIndex: 0,
    frameStyle: 'none',
  });

  const updateForm = (key: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  // Photo handling
  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newPhotos = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        progress: 100,
      }));
    setPhotos((prev) => [...prev, ...newPhotos]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  }, []);

  // Generation
  const generationSteps = [
    'Uploading photos…',
    'Analyzing your event…',
    'Writing LinkedIn post…',
    'Writing Instagram story…',
    'Writing blog summary…',
    'Applying brand kit…',
  ];

  const handleGenerate = async () => {
    setGenerating(true);
    setGenerationStep(0);

    // Simulate generation progress
    for (let i = 0; i < generationSteps.length; i++) {
      setGenerationStep(i);
      await new Promise((r) => setTimeout(r, 1200));
    }

    try {
      // 1. Create the event in Supabase
      const createRes = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          date: form.date,
          location: form.location,
          eventType: form.eventType,
          notes: form.notes,
        }),
      });

      if (!createRes.ok) {
        throw new Error('Failed to create event in database');
      }

      const { event } = await createRes.json();
      const eventId = event.id;

      // 2. Call internal API proxy with the real Event ID
      const res = await fetch(`/api/events/${eventId}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventData: {
            name: form.name,
            date: form.date,
            location: form.location,
            eventType: form.eventType,
            notes: form.notes,
          },
          brandKit: {
            primaryColor: form.primaryColor,
            secondaryColor: form.secondaryColor,
            accentColor: form.accentColor,
            fontHeading: FONT_PAIRS[form.fontPairIndex].heading,
            fontBody: FONT_PAIRS[form.fontPairIndex].body,
            frameStyle: form.frameStyle,
          }
        }),
      });

      if (res.ok) {
        const json = await res.json();
        const finalResult = json.data;
        
        // Save the real output from the proxy into browser storage for quick display
        localStorage.setItem('latestGeneratedContent', JSON.stringify(finalResult));
        addToast('Content and image generated successfully!', 'success');
        router.push(`/dashboard/events/${eventId}`);
      } else {
        const error = await res.json();
        throw new Error(error.error || 'Generation failed');
      }
    } catch (err: any) {
      console.error('Generation Error:', err);
      addToast(err.message || 'Generation failed', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const canProceed = () => {
    if (currentStep === 0) return form.name.trim() !== '';
    if (currentStep === 1) return true;
    return true;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Generation overlay */}
      <AnimatePresence>
        {generating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="text-center space-y-8 max-w-md">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  Generating your content
                </h2>
                <p className="text-text-muted text-sm">This usually takes about 30 seconds...</p>
              </div>
              <div className="space-y-3 text-left">
                {generationSteps.map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    {i < generationStep ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', bounce: 0.5 }}
                        className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center"
                      >
                        <Check className="w-3.5 h-3.5 text-green-400" />
                      </motion.div>
                    ) : i === generationStep ? (
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-surface border border-border" />
                    )}
                    <span className={`text-sm ${i <= generationStep ? 'text-text-primary' : 'text-text-dim'}`}>
                      {step}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:bg-surface-hover transition-colors">
          <ArrowLeft className="w-5 h-5 text-text-muted" />
        </button>
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Create new event</h1>
          <p className="text-sm text-text-muted mt-1">Fill in the details and generate content</p>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <React.Fragment key={step}>
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                i === currentStep
                  ? 'bg-primary/15 text-primary border border-primary/25'
                  : i < currentStep
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-surface text-text-dim border border-border'
              }`}
            >
              {i < currentStep ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <span>{i + 1}</span>
              )}
              <span className="hidden sm:inline">{step}</span>
            </div>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-border" />}
          </React.Fragment>
        ))}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step 1: Event Details */}
          {currentStep === 0 && (
            <Card hover={false} className="space-y-5">
              <Input
                label="Event name"
                placeholder="e.g. TechConf 2025 Annual Summit"
                value={form.name}
                onChange={(e) => updateForm('name', e.target.value)}
              />
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Event date"
                  type="date"
                  value={form.date}
                  onChange={(e) => updateForm('date', e.target.value)}
                />
                <Input
                  label="Location"
                  placeholder="e.g. San Francisco, CA"
                  value={form.location}
                  onChange={(e) => updateForm('location', e.target.value)}
                />
              </div>
              <Select
                label="Event type"
                value={form.eventType}
                onChange={(e) => updateForm('eventType', e.target.value)}
                options={EVENT_TYPES.map((t) => ({ value: t, label: t }))}
              />
              <Textarea
                label="Notes / Description"
                placeholder="Key moments, speakers, themes, or any details you'd like included in the content..."
                value={form.notes}
                onChange={(e) => updateForm('notes', e.target.value)}
              />
            </Card>
          )}

          {/* Step 2: Upload Photos */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div
                className={`drag-zone rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${dragActive ? 'active' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById('photo-input')?.click()}
              >
                <input
                  id="photo-input"
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Drop your photos here</h3>
                <p className="text-sm text-text-muted">or click to browse · JPG, PNG, WebP up to 10MB each</p>
              </div>

              {photos.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {photos.map((photo, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group rounded-xl overflow-hidden aspect-square bg-surface border border-border"
                    >
                      <img
                        src={photo.preview}
                        alt={`Upload ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removePhoto(i)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      {photo.progress < 100 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-border">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${photo.progress}%` }}
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Brand Kit & Frame Selection */}
          {currentStep === 2 && (
            <div className="space-y-8">
              {/* Color Palette */}
              <Card hover={false}>
                <h3 className="text-lg font-semibold mb-4">Color Palette</h3>
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="space-y-2">
                    <label className="text-sm text-text-muted">Primary</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={form.primaryColor}
                        onChange={(e) => updateForm('primaryColor', e.target.value)}
                        className="w-10 h-10 rounded-lg border border-border cursor-pointer bg-transparent"
                      />
                      <span className="text-sm font-mono text-text-muted">{form.primaryColor}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-text-muted">Secondary</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={form.secondaryColor}
                        onChange={(e) => updateForm('secondaryColor', e.target.value)}
                        className="w-10 h-10 rounded-lg border border-border cursor-pointer bg-transparent"
                      />
                      <span className="text-sm font-mono text-text-muted">{form.secondaryColor}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-text-muted">Accent</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={form.accentColor}
                        onChange={(e) => updateForm('accentColor', e.target.value)}
                        className="w-10 h-10 rounded-lg border border-border cursor-pointer bg-transparent"
                      />
                      <span className="text-sm font-mono text-text-muted">{form.accentColor}</span>
                    </div>
                  </div>
                </div>
                {/* Live preview swatch */}
                <div className="flex gap-2 mt-4">
                  <div className="h-8 flex-1 rounded-lg" style={{ background: form.primaryColor }} />
                  <div className="h-8 flex-1 rounded-lg" style={{ background: form.secondaryColor }} />
                  <div className="h-8 flex-1 rounded-lg" style={{ background: form.accentColor }} />
                </div>
              </Card>

              {/* Font Selection */}
              <Card hover={false}>
                <h3 className="text-lg font-semibold mb-4">Typography</h3>
                <Select
                  label="Font pair"
                  value={String(form.fontPairIndex)}
                  onChange={(e) => updateForm('fontPairIndex', parseInt(e.target.value))}
                  options={FONT_PAIRS.map((fp, i) => ({ value: String(i), label: fp.label }))}
                />
                <div className="mt-4 p-4 bg-input-bg border border-border rounded-xl">
                  <p className="text-xs text-text-muted mb-2">Preview</p>
                  <p className="text-xl font-bold mb-1" style={{ fontFamily: `${FONT_PAIRS[form.fontPairIndex].heading}, sans-serif` }}>
                    Your Event Name
                  </p>
                  <p className="text-sm text-text-muted" style={{ fontFamily: `${FONT_PAIRS[form.fontPairIndex].body}, sans-serif` }}>
                    This is how your body text will look in the generated content.
                  </p>
                </div>
              </Card>

              {/* Frame Selection */}
              <Card hover={false}>
                <h3 className="text-lg font-semibold mb-4">Photo Frame Style</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {FRAME_STYLES.map((frame) => (
                    <button
                      key={frame.value}
                      onClick={() => updateForm('frameStyle', frame.value)}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                        form.frameStyle === frame.value
                          ? 'border-primary bg-primary/5 shadow-[0_0_20px_rgba(108,34,230,0.2)]'
                          : 'border-border bg-surface hover:border-border-hover'
                      }`}
                    >
                      <div className={`w-full aspect-video rounded-lg mb-3 flex items-center justify-center ${
                        frame.value === 'none' ? 'bg-input-bg' :
                        frame.value === 'minimal' ? 'bg-input-bg border-2' :
                        frame.value === 'rounded' ? 'bg-input-bg rounded-2xl shadow-lg' :
                        frame.value === 'polaroid' ? 'bg-white' :
                        frame.value === 'branded' ? 'bg-input-bg' :
                        'bg-input-bg'
                      }`} style={
                        frame.value === 'minimal' ? { borderColor: form.primaryColor } :
                        frame.value === 'neon' ? { boxShadow: `0 0 15px ${form.primaryColor}40, inset 0 0 15px ${form.primaryColor}20` } :
                        {}
                      }>
                        <ImageIcon className="w-6 h-6 text-text-dim" />
                      </div>
                      <p className="text-sm font-medium">{frame.label}</p>
                      <p className="text-xs text-text-muted mt-0.5">{frame.description}</p>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Generate button */}
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                icon={<Sparkles className="w-5 h-5" />}
                onClick={handleGenerate}
                loading={generating}
              >
                Generate my content
              </Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      {!generating && (
        <div className="flex justify-between">
          <Button
            variant="ghost"
            onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
            disabled={currentStep === 0}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            Back
          </Button>
          {currentStep < steps.length - 1 && (
            <Button
              variant="primary"
              onClick={() => setCurrentStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={!canProceed()}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Continue
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
