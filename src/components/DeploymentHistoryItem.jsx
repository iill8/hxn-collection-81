// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { CheckCircle2, AlertTriangle, Loader2, ChevronRight, ExternalLink, GitBranch } from 'lucide-react';
// @ts-ignore;
import { Button } from '@/components/ui';

export function DeploymentHistoryItem({
  deployment,
  onRedeploy,
  onCancel,
  onViewLogs
}) {
  const getStatusIcon = status => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-[#10b981]" />;
      case 'in_progress':
        return <Loader2 className="w-5 h-5 text-[#f59e0b] animate-spin" />;
      case 'failed':
        return <AlertTriangle className="w-5 h-5 text-[#ef4444]" />;
      default:
        return <ChevronRight className="w-5 h-5 text-[#94a3b8]" />;
    }
  };
  const getStatusBadge = status => {
    const badges = {
      success: {
        bg: 'bg-[#10b981]',
        text: 'text-white',
        label: '成功'
      },
      in_progress: {
        bg: 'bg-[#f59e0b]',
        text: 'text-white',
        label: '进行中'
      },
      failed: {
        bg: 'bg-[#ef4444]',
        text: 'text-white',
        label: '失败'
      }
    };
    return badges[status] || badges.success;
  };
  const badge = getStatusBadge(deployment.status);
  return <div className="bg-[#1e293b] rounded-lg p-4 border border-[#475569] hover:border-[#10b981] transition-all cursor-pointer">
      <div className="flex items-center gap-4">
        {/* 状态图标 */}
        <div className="flex items-center gap-3">
          {getStatusIcon(deployment.status)}
          <span className={`px-3 py-1 rounded-full text-xs font-semibold font-[JetBrains_Mono] ${badge.bg} ${badge.text}`}>
            {badge.label}
          </span>
        </div>

        {/* 仓库信息 */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="text-white font-semibold font-[JetBrains_Mono]">
              {deployment.repository}
            </div>
            <GitBranch className="w-4 h-4 text-[#94a3b8]" />
            <div className="text-[#94a3b8] text-sm font-[Fira_Code]">
              {deployment.branch}
            </div>
          </div>
          <div className="flex items-center gap-4 text-[#64748b] text-sm font-[Fira_Code]">
            <span>
              <span className="text-[#94a3b8]">Commit:</span>
              <span className="text-[#10b981]">{deployment.commit}</span>
            </span>
            <span>
              <span className="text-[#94a3b8]">时长:</span>
              <span className="text-white">{deployment.duration}</span>
            </span>
            <span>
              <span className="text-[#94a3b8]">环境:</span>
              <span className={`text-white ${deployment.environment === 'production' ? 'text-[#10b981]' : ''}`}>{deployment.environment}</span>
            </span>
          </div>
        </div>

        {/* 部署时间 */}
        <div className="text-[#94a3b8] text-sm font-[Fira_Code]">
          {deployment.deployTime}
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => onViewLogs(deployment.id)} className="bg-[#475569] hover:bg-[#64748b] text-white border-[#475569] font-[Fira_Code]">
            <ExternalLink className="w-4 h-4" />
            查看日志
          </Button>
          {deployment.status === 'failed' && <Button size="sm" onClick={() => onRedeploy(deployment.id)} className="bg-[#10b981] hover:bg-[#059669] text-white font-[Fira_Code]">
              重新部署
            </Button>}
          {deployment.status === 'in_progress' && <Button size="sm" variant="destructive" onClick={() => onCancel(deployment.id)} className="bg-[#ef4444] hover:bg-[#dc2626] text-white font-[Fira_Code]">
              取消部署
            </Button>}
        </div>
      </div>
    </div>;
}