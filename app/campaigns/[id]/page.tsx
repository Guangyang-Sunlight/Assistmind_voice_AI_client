"use client";

import React from "react";

import { useCampaignDetail } from "@/hooks/useCampaignDetail";
import {
  CampaignDetailHeader,
  CampaignDetailMetrics,
  CampaignDetailTabs,
  CallRecordsTable,
  RecipientsTable,
  MessageSetupSection,
  InsightsCharts,
  CampaignDetailError,
  CampaignsLayout,
} from "@/components/campaigns";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function CampaignDetailPage() {
  const {
    // Campaign data
    campaignName,
    campaignStatus,
    campaignStatusColor,
    isLoading,
    error,

    // UI state
    sidebarCollapsed,
    setSidebarCollapsed,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    activeTab,
    setActiveTab,
    showTooltip,

    // Data
    tabs,
    metrics,
    callRecords,
    recipients,
    messageSetup,
    timeMetricsData,
    callResultsData,
    chartOptions,

    // Event handlers
    // handleExport,
    // handleDelete,
    // handleDownloadRecording,
    // handlePlayRecording,
    toggleTooltip,
    // retry,
  } = useCampaignDetail();

  // Show error state
  if (error) {
    return <CampaignDetailError error={error} />;
  }

  return (
    <CampaignsLayout
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      isMobileMenuOpen={isMobileMenuOpen}
      onMobileMenuClose={() => setIsMobileMenuOpen(false)}
      onMobileMenuToggle={() => setIsMobileMenuOpen(true)}
    >
      <div className="space-y-4 sm:space-y-6">
        {/* Campaign Header */}
        <CampaignDetailHeader
          campaignName={campaignName}
          status={campaignStatus}
          statusColor={campaignStatusColor}
          // onExport={handleExport}
          // onDelete={handleDelete}
          isLoading={isLoading}
        />

        {/* Metric Cards */}
        <CampaignDetailMetrics metrics={metrics} />

        {/* Navigation Tabs */}
        <Card >
          <CardHeader>
            <CampaignDetailTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </CardHeader>

          <CardContent>
            {/* Tab Content */}
            {activeTab === "call-records" && (
              <CallRecordsTable
                records={callRecords}
                showTooltip={showTooltip}
                onToggleTooltip={toggleTooltip}
                // onDownloadRecording={handleDownloadRecording}
                // onPlayRecording={handlePlayRecording}
              />
            )}

            {activeTab === "recipients" && (
              <RecipientsTable recipients={recipients} />
            )}

            {activeTab === "message-setup" && (
              <MessageSetupSection
                openingMessage={messageSetup.openingMessage}
                scheduledTime={messageSetup.scheduledTime}
                startedTime={messageSetup.startedTime}
                callPrompt={messageSetup.callPrompt}
              />
            )}

            {activeTab === "insights" && (
              <InsightsCharts
                timeMetricsData={timeMetricsData}
                callResultsData={callResultsData}
                chartOptions={chartOptions}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </CampaignsLayout>
  );
}
