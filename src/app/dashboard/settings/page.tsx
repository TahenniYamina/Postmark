'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, CreditCard, Plug, Save, Wifi, WifiOff, } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input, { Textarea } from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Tabs from '@/components/ui/Tabs';
import Badge from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';

const settingsTabs = [
  { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  { id: 'organization', label: 'Organization', icon: <Building2 className="w-4 h-4" /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard className="w-4 h-4" /> },
  { id: 'integrations', label: 'Integrations', icon: <Plug className="w-4 h-4" /> },
];

export default function SettingsPage() {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [testingWebhook, setTestingWebhook] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'untested' | 'connected' | 'failed'>('untested');
  const [webhookUrl, setWebhookUrl] = useState(
    process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg'
  );
  const [imageWebhookUrl, setImageWebhookUrl] = useState(
    process.env.NEXT_PUBLIC_N8N_IMAGE_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg1'
  );

  const [profile, setProfile] = useState({
    fullName: 'Demo User',
    email: 'demo@postmark.app',
  });

  const [org, setOrg] = useState({
    name: 'My Organization',
    website: '',
    description: '',
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 5000));
    addToast('Settings saved!', 'success');
    setSaving(false);
  };

  const testWebhook = async () => {
    setTestingWebhook(true);
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          test: true,
          timestamp: new Date().toISOString(),
          source: 'postmark-settings',
        }),
      });
      if (response.ok) {
        setWebhookStatus('connected');
        addToast('Webhook connected successfully!', 'success');
      } else {
        setWebhookStatus('failed');
        addToast('Webhook returned an error', 'error');
      }
    } catch {
      setWebhookStatus('failed');
      addToast('Could not reach webhook URL', 'error');
    } finally {
      setTestingWebhook(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Settings</h1>
        <p className="text-sm text-text-muted mt-1">Manage your account, organization, and integrations</p>
      </div>

      <Tabs tabs={settingsTabs} activeTab={activeTab} onChange={setActiveTab} />

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Profile */}
        {activeTab === 'profile' && (
          <Card hover={false} className="space-y-5">
            <h2 className="text-lg font-semibold">Profile Information</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center">
                <span className="text-xl font-bold text-primary">DU</span>
              </div>
              <Button variant="ghost" size="sm">Change avatar</Button>
            </div>
            <Input
              label="Full name"
              value={profile.fullName}
              onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              helperText="Changing email requires re-verification"
            />
            <Button variant="primary" loading={saving} onClick={handleSave} icon={<Save className="w-4 h-4" />}>
              Save changes
            </Button>
          </Card>
        )}

        {/* Organization */}
        {activeTab === 'organization' && (
          <Card hover={false} className="space-y-5">
            <h2 className="text-lg font-semibold">Organization Settings</h2>
            <Input
              label="Organization name"
              value={org.name}
              onChange={(e) => setOrg({ ...org, name: e.target.value })}
            />
            <Input
              label="Website"
              placeholder="https://yourcompany.com"
              value={org.website}
              onChange={(e) => setOrg({ ...org, website: e.target.value })}
            />
            <Textarea
              label="Description"
              placeholder="Brief description of your organization..."
              value={org.description}
              onChange={(e) => setOrg({ ...org, description: e.target.value })}
            />
            <div className="pt-4 border-t border-border">
              <h3 className="text-sm font-semibold text-red-400 mb-2">Danger Zone</h3>
              <p className="text-xs text-text-muted mb-3">Once you delete an organization, there is no going back.</p>
              <Button variant="danger" size="sm">Delete organization</Button>
            </div>
            <Button variant="primary" loading={saving} onClick={handleSave} icon={<Save className="w-4 h-4" />}>
              Save changes
            </Button>
          </Card>
        )}

        {/* Billing */}
        {activeTab === 'billing' && (
          <Card hover={false} className="space-y-5">
            <h2 className="text-lg font-semibold">Billing & Plan</h2>
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Current Plan</p>
                  <p className="text-2xl font-bold mt-1">Starter <span className="text-sm font-normal text-text-muted">(Free)</span></p>
                </div>
                <Badge variant="default">Active</Badge>
              </div>
              <p className="text-sm text-text-muted mt-2">3 events per month · 1 brand kit</p>
            </div>
            <Button variant="primary">Upgrade to Pro</Button>
          </Card>
        )}

        {/* Integrations */}
        {activeTab === 'integrations' && (
          <Card hover={false} className="space-y-5">
            <h2 className="text-lg font-semibold">n8n Webhook Integration</h2>
            <p className="text-sm text-text-muted">
              Connect Postmark to your n8n workflows. Content generation requests will be sent to this webhook URL.
            </p>
            <Input
              label="Content Webhook URL (JSON)"
              value={webhookUrl}
              onChange={(e) => { setWebhookUrl(e.target.value); setWebhookStatus('untested'); }}
              placeholder="https://your-n8n-instance.com/webhook/..."
            />
            <Input
              label="Image Webhook URL (Binary)"
              value={imageWebhookUrl}
              onChange={(e) => { setImageWebhookUrl(e.target.value); setWebhookStatus('untested'); }}
              placeholder="https://your-n8n-instance.com/webhook/..."
            />
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                size="sm"
                onClick={testWebhook}
                loading={testingWebhook}
              >
                Test webhook
              </Button>
              <div className="flex items-center gap-2">
                {webhookStatus === 'connected' && (
                  <>
                    <Wifi className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">Connected</span>
                  </>
                )}
                {webhookStatus === 'failed' && (
                  <>
                    <WifiOff className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-400">Failed</span>
                  </>
                )}
                {webhookStatus === 'untested' && (
                  <span className="text-sm text-text-dim">Not tested</span>
                )}
              </div>
            </div>

            <div className="p-4 bg-input-bg border border-border rounded-xl">
              <p className="text-xs text-text-muted mb-2">Example payload sent to webhook:</p>
              <pre className="text-xs text-text-primary font-mono overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify({
                  eventId: "uuid",
                  orgId: "uuid",
                  eventName: "Event Name",
                  eventDate: "2025-03-15",
                  location: "San Francisco, CA",
                  eventType: "Conference",
                  notes: "Event notes...",
                  photos: ["url1", "url2"],
                  brandKit: {
                    primaryColor: "#6C22E6",
                    secondaryColor: "#1A1AFF",
                    accentColor: "#8B5CF6",
                    fontHeading: "Inter",
                    fontBody: "Inter",
                    frameStyle: "neon"
                  }
                }, null, 2)}
              </pre>
            </div>

            <Button variant="primary" loading={saving} onClick={handleSave} icon={<Save className="w-4 h-4" />}>
              Save settings
            </Button>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
