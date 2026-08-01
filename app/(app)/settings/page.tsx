'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { User, Bell, Lock, Palette, Mail, Save } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <Lock className="w-5 h-5" /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette className="w-5 h-5" /> },
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account, preferences, and privacy settings
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border pb-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Profile Information
              </h2>

              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center text-4xl flex-shrink-0">
                  🎯
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Profile Picture</p>
                  <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">
                    Change Photo
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Alex"
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Chen"
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="alex@example.com"
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Bio
                  </label>
                  <textarea
                    defaultValue="Digital creator passionate about web development and AI"
                    rows={4}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-white font-semibold hover:shadow-premium-lg transition-all">
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                  <button className="px-6 py-3 rounded-lg bg-muted text-foreground font-semibold hover:bg-muted/80 transition-all">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Notification Preferences
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: 'Learning Reminders',
                  description: 'Get daily reminders to continue your learning',
                },
                {
                  title: 'Achievement Notifications',
                  description: 'Be notified when you reach milestones',
                },
                {
                  title: 'Recommendations',
                  description: 'Receive personalized course recommendations',
                },
                {
                  title: 'Community Updates',
                  description: 'Updates from community members you follow',
                },
                {
                  title: 'Email Digest',
                  description: 'Weekly summary of your progress',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/50 transition-all"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={idx < 3}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-muted peer-checked:bg-primary rounded-full peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Privacy & Security Tab */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Password & Security
              </h2>

              <div className="space-y-6">
                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/50 transition-all text-left group">
                  <div>
                    <p className="font-medium text-foreground">Change Password</p>
                    <p className="text-sm text-muted-foreground">
                      Last changed 3 months ago
                    </p>
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-all">
                    →
                  </span>
                </button>

                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/50 transition-all text-left group">
                  <div>
                    <p className="font-medium text-foreground">
                      Two-Factor Authentication
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Currently disabled
                    </p>
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-all">
                    →
                  </span>
                </button>

                <button className="w-full flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/50 transition-all text-left group">
                  <div>
                    <p className="font-medium text-foreground">
                      Connected Applications
                    </p>
                    <p className="text-sm text-muted-foreground">2 apps connected</p>
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-all">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Appearance Tab */}
        {activeTab === 'appearance' && (
          <div className="bg-card border border-border rounded-2xl p-8 shadow-premium">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Appearance Settings
            </h2>

            <div className="space-y-6">
              <div>
                <p className="font-medium text-foreground mb-4">Theme</p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { name: 'Dark', value: 'dark', color: 'bg-slate-900' },
                    { name: 'Light', value: 'light', color: 'bg-white' },
                    { name: 'Auto', value: 'auto', color: 'bg-gradient-to-r from-slate-900 to-white' },
                  ].map((theme) => (
                    <button
                      key={theme.value}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        theme.value === 'dark'
                          ? 'border-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className={`w-full h-12 rounded-lg ${theme.color} mb-2`} />
                      <p className="font-medium text-foreground text-sm">
                        {theme.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium text-foreground mb-4">Font Size</p>
                <div className="flex gap-2">
                  {['Small', 'Normal', 'Large'].map((size) => (
                    <button
                      key={size}
                      className={`px-6 py-2 rounded-lg border transition-all ${
                        size === 'Normal'
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
