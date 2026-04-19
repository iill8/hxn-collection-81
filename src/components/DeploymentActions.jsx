// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Play, Stop, FileText, Settings, ChevronDown } from 'lucide-react';
// @ts-ignore;
import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Input } from '@/components/ui';

export function DeploymentActions({
  onRedeploy,
  onCancel,
  onViewLogs,
  refreshData
}) {
  const [selectedRepo, setSelectedRepo] = useState('frontend-app');
  const [selectedBranch, setSelectedBranch] = useState('main');
  const [commitHash, setCommitHash] = useState('');
  const repositories = [{
    value: 'frontend-app',
    label: 'frontend-app'
  }, {
    value: 'api-service',
    label: 'api-service'
  }, {
    value: 'backend-core',
    label: 'backend-core'
  }, {
    value: 'database-service',
    label: 'database-service'
  }];
  const branches = [{
    value: 'main',
    label: 'main'
  }, {
    value: 'develop',
    label: 'develop'
  }, {
    value: 'feature/auth',
    label: 'feature/auth'
  }, {
    value: 'feature/ui',
    label: 'feature/ui'
  }];
  const handleNewDeploy = () => {
    console.log('New deploy:', {
      repo: selectedRepo,
      branch: selectedBranch,
      commit: commitHash
    });
    // 这里可以调用实际的部署 API
    onRedeploy('new');
    refreshData();
  };
  return <div className="bg-[#334155] rounded-lg p-6 border border-[#475569] shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4 font-[JetBrains_Mono] flex items-center gap-2">
        <Settings className="w-6 h-6 text-[#10b981]" />
        <span>部署操作</span>
      </h2>

      {/* 快速操作按钮 */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button onClick={() => onRedeploy(0)} className="bg-[#10b981] hover:bg-[#059669] text-white font-[Fira_Code] flex items-center gap-2">
          <Play className="w-5 h-5" />
          <span>快速部署</span>
        </Button>
        <Button onClick={() => onCancel(0)} className="bg-[#ef4444] hover:bg-[#dc2626] text-white font-[Fira_Code] flex items-center gap-2">
          <Stop className="w-5 h-5" />
          <span>取消部署</span>
        </Button>
        <Button onClick={() => onViewLogs(0)} className="bg-[#475569] hover:bg-[#64748b] text-white font-[Fira_Code] flex items-center gap-2">
          <FileText className="w-5 h-5" />
          <span>查看日志</span>
        </Button>
        <Button onClick={refreshData} className="bg-[#475569] hover:bg-[#64748b] text-white font-[Fira_Code] flex items-center gap-2">
          <Stop className="w-5 h-5" />
          <span>刷新数据</span>
        </Button>
      </div>

      {/* 新部署配置 */}
      <div className="bg-[#1e293b] rounded-lg p-4 border border-[#475569]">
        <h3 className="text-white font-semibold mb-3 font-[JetBrains_Mono] flex items-center gap-2">
          <ChevronDown className="w-4 h-4 text-[#10b981]" />
          <span>新部署配置</span>
        </h3>
        <div className="space-y-3">
          <Select value={selectedRepo} onValueChange={setSelectedRepo}>
            <SelectTrigger className="bg-[#475569] border-[#64748b] text-white font-[Fira_Code]">
              <SelectValue placeholder="选择仓库" />
            </SelectTrigger>
            <SelectContent className="bg-[#1e293b] border-[#475569]">
              {repositories.map(repo => <SelectItem key={repo.value} value={repo.value}>
                  {repo.label}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={selectedBranch} onValueChange={setSelectedBranch}>
            <SelectTrigger className="bg-[#475569] border-[#64748b] text-white font-[Fira_Code]">
              <SelectValue placeholder="选择分支" />
            </SelectTrigger>
            <SelectContent className="bg-[#1e293b] border-[#475569]">
              {branches.map(branch => <SelectItem key={branch.value} value={branch.value}>
                  {branch.label}
                </SelectItem>)}
            </SelectContent>
          </Select>

          <Input placeholder="输入 Commit Hash (可选)" value={commitHash} onChange={e => setCommitHash(e.target.value)} className="bg-[#475569] border-[#64748b] text-white font-[Fira_Code]" />

          <Button onClick={handleNewDeploy} className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-[Fira_Code] flex items-center justify-center gap-2">
            <Play className="w-5 h-5" />
            <span>开始部署</span>
          </Button>
        </div>
      </div>
    </div>;
}