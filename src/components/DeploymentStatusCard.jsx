// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Activity, Clock, TrendingUp, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

export function DeploymentStatusCard({
  currentStatus,
  deployments,
  loading
}) {
  const activeDeployment = deployments.find(d => d.status === 'in_progress');
  const getStatusIcon = status => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-8 h-8 text-[#10b981]" />;
      case 'in_progress':
        return <Loader2 className="w-8 h-8 text-[#f59e0b] animate-spin" />;
      case 'failed':
        return <AlertTriangle className="w-8 h-8 text-[#ef4444]" />;
      default:
        return <Activity className="w-8 h-8 text-[#94a3b8]" />;
    }
  };
  return <div className="bg-[#334155] rounded-lg p-6 border border-[#475569] shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4 font-[JetBrains_Mono] flex items-center gap-2">
        <Activity className="w-6 h-6 text-[#10b981]" />
        <span>当前状态</span>
      </h2>

      {/* 活动部署 */}
      <div className="space-y-4">
        {loading ? <div className="flex items-center justify-center bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
            <Loader2 className="w-6 h-6 text-[#94a3b8] animate-spin" />
            <span className="text-[#94a3b8] ml-3 font-[Fira_Code]">加载中...</span>
          </div> : activeDeployment ? <div className="flex items-center gap-4 bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
          {getStatusIcon('in_progress')}
          <div className="flex-1">
            <div className="text-white font-semibold font-[JetBrains_Mono]">
              {activeDeployment.repository} - {activeDeployment.branch}
            </div>
            <div className="text-[#94a3b8] text-sm mt-1">
              部署进行中 | 环境 {activeDeployment.environment}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="bg-[#475569] rounded-full h-2 w-32">
                <div className="bg-[#f59e0b] h-2 rounded-full animate-pulse" style={{
                width: `${activeDeployment.progress}%`
              }} />
              </div>
              <span className="text-[#f59e0b] text-xs font-[JetBrains_Mono]">{activeDeployment.progress}%</span>
            </div>
          </div>
        </div> : <div className="flex items-center justify-center bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
          <CheckCircle2 className="w-6 h-6 text-[#10b981]" />
          <span className="text-[#94a3b8] ml-3 font-[Fira_Code]">暂无进行中的部署</span>
        </div>}
      </div>

      {/* 统计数据 */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#10b981]" />
            <span className="text-[#94a3b8] text-sm">总部署次数</span>
          </div>
          <div className="text-2xl font-bold text-white font-[JetBrains_Mono]">
            {loading ? '-' : currentStatus.totalDeployments}
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
            <span className="text-[#94a3b8] text-sm">成功率</span>
          </div>
          <div className="text-2xl font-bold text-white font-[JetBrains_Mono]">
            {loading ? '-' : currentStatus.successRate}%
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-lg p-4 border border-[#475569] col-span-2">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-[#10b981]" />
            <span className="text-[#94a3b8] text-sm">平均部署时长</span>
          </div>
          <div className="text-2xl font-bold text-white font-[JetBrains_Mono]">
            {loading ? '-' : currentStatus.avgDuration}
          </div>
        </div>
      </div>
    </div>;
}