"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { settingsService } from "@/lib/services/settingsService";
import { showToast } from "@/lib/utils/toast";

export default function DeveloperSection() {
  const [webhooksEnabled, setWebhooksEnabled] = useState(true);
  const [webhookUrl, setWebhookUrl] = useState(
    "https://api.example.com/webhooks"
  );
  const [webhookSecret, setWebhookSecret] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveWebhookConfiguration = async () => {
    setIsLoading(true);
    try {
      const result = await settingsService.updateWebhookConfig({
        enabled: webhooksEnabled,
        url: webhookUrl,
        secret: webhookSecret,
      });

      if (result.success) {
        showToast.success(result.message);
      } else {
        showToast.error(result.message);
      }
    } catch (error) {
      showToast.error("Failed to save webhook configuration");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <span className="text-lg font-semibold font-manrope text-gray-900">
          Enable Webhooks
        </span>
        <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out">
          <Switch
            checked={webhooksEnabled}
            onCheckedChange={setWebhooksEnabled}
            className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
          />
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <Label
            htmlFor="webhook-url"
            className="text-base font-semibold font-manrope text-gray-900 mb-2 block"
          >
            Webhook URL
          </Label>
          <Input
            id="webhook-url"
            type="url"
            placeholder="Enter webhook URL"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
          />
        </div>

        <div>
          <Label
            htmlFor="webhook-secret"
            className="text-base font-semibold font-manrope text-gray-900 mb-2 block"
          >
            Webhook Secret (Optional)
          </Label>
          <Input
            id="webhook-secret"
            type="password"
            placeholder="Enter webhook Secret"
            value={webhookSecret}
            onChange={(e) => setWebhookSecret(e.target.value)}
            className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
          />
          <p className="text-sm font-semibold font-manrope text-gray-700 mt-1">
            Used for HMAC-SHA256 signature verification
          </p>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <Button
          onClick={handleSaveWebhookConfiguration}
          disabled={isLoading}
          className="w-full h-14 bg-[#4A48FF] hover:bg-[#4A48FF] text-white px-6 py-3 rounded-xl font-bold text-base font-manrope disabled:opacity-50 sm:w-auto"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </div>
          ) : (
            "Save configuration"
          )}
        </Button>
      </div>
    </div>
  );
}
