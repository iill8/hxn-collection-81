// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Filter, Search, Loader2 } from 'lucide-react';
// @ts-ignore;
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';

import { DeploymentHistoryItem } from '@/components/DeploymentHistoryItem.jsx';
export function DeploymentHistoryList({
  deployments,
  loading,
  onRedeploy,
  onCancel,
  onViewLogs
}) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const filteredDeployments = deployments.filter(deployment => {
    const matchesFilter = filter === 'all' || deployment.status === filter;
    const matchesSearch = deployment.repository.toLowerCase().includes(searchQuery.toLowerCase()) || deployment.branch.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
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
  return <div className="bg-[#334155] rounded-lg p-6 border border-[#475569] shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white font-[JetBrains_Mono] flex items-center gap-2">
          <Filter className="w-6 h-6 text-[#10b981]" />
          <span>部署历史</span>
          <span className="text-[#94a3b8] text-sm">({filteredDeployments.length} 条记录)</span>
        </h2>
      </div>

      {/* 筛选和搜索 */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-[#94a3b8]" />
          <Input placeholder="搜索仓库或分支..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} disabled={loading} className="bg-[#1e293b] border-[#475569] text-white pl-10 font-[Fira_Code] disabled:opacity-50 disabled:cursor-not-allowed" />
        </div>
        <Select value={filter} onValueChange={setFilter} disabled={loading}>
          <SelectTrigger className="w-[180px] bg-[#1e293b] border-[#475569] text-white font-[Fira_Code] disabled:opacity-50 disabled:cursor-not-allowed">
            <SelectValue placeholder="筛选状态" />
          </SelectTrigger>
          <SelectContent className="bg-[#1e293b] border-[#475569]">
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="success">成功</SelectItem>
            <SelectItem value="in_progress">进行中</SelectItem>
            <SelectItem value="failed">失败</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 历史记录列表 */}
      {loading ? <div className="bg-[#1e293b] rounded-lg p-8 border border-[#475569] flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#94a3b8] animate-spin mb-3" />
          <div className="text-[#94a3b8] font-[Fira_Code]">正在加载部署历史...</div>
        </div> : filteredDeployments.length > 0 ? <div className="space-y-3">
          {filteredDeployments.map(deployment => <DeploymentHistoryItem key={deployment.id} deployment={deployment} onRedeploy={onRedeploy} onCancel={onCancel} onViewLogs={onViewLogs} />)}
        </div> : <div className="bg-[#1e293b] rounded-lg p-8 border border-[#475569] text-center">
          <div className="text-[#94a3b8] text-lg mb-2 font-[JetBrains_Mono]">
            没有找到匹配的部署记录
          </div>
          <div className="text-[#64748b] text-sm">
            请尝试调整筛选条件或搜索关键词
          </div>
        </div>}
    </div>;
}