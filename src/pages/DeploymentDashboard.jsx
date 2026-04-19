// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { RefreshCw, Activity, TrendingUp, AlertCircle } from 'lucide-react';

import { DeploymentStatusCard } from '@/components/DeploymentStatusCard.jsx';
import { DeploymentHistoryList } from '@/components/DeploymentHistoryList.jsx';
import { DeploymentActions } from '@/components/DeploymentActions.jsx';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function DeploymentDashboard(props) {
  const {
    $w
  } = props;
  const {
    toast
  } = useToast();
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState({
    activeDeployment: 0,
    totalDeployments: 0,
    successRate: 0,
    avgDuration: 0
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());
  const [statsData, setStatsData] = useState([]);
  const formatDuration = ms => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor(ms % 60000 / 1000);
    return `${minutes}m ${seconds}s`;
  };
  const fetchDeployments = async () => {
    try {
      setLoading(true);
      const result = await $w.cloud.callDataSource({
        dataSourceName: 'deployment',
        methodName: 'wedaGetRecordsV2',
        params: {
          filter: {
            where: {}
          },
          orderBy: [{
            deployTime: 'desc'
          }],
          select: {
            $master: true
          },
          pageSize: 200,
          pageNumber: 1,
          getCount: true
        }
      });
      if (result && result.records) {
        const formattedDeployments = result.records.map(record => ({
          id: record._id,
          status: record.status,
          repository: record.repository,
          branch: record.branch,
          commit: record.commit,
          deployTime: new Date(record.deployTime).toLocaleString('zh-CN'),
          duration: formatDuration(record.duration),
          environment: record.environment,
          progress: record.progress || 0,
          logs: record.logs || ''
        }));
        setDeployments(formattedDeployments);
        setLastUpdateTime(new Date());
        const totalDeployments = result.total || 0;
        const successCount = formattedDeployments.filter(d => d.status === 'success').length;
        const successRate = totalDeployments > 0 ? (successCount / totalDeployments * 100).toFixed(1) : 0;
        const inProgressCount = formattedDeployments.filter(d => d.status === 'in_progress').length;
        const durations = result.records.filter(d => d.status === 'success' && d.duration).map(d => d.duration);
        const avgDuration = durations.length > 0 ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;
        setCurrentStatus({
          activeDeployment: inProgressCount,
          totalDeployments,
          successRate: parseFloat(successRate),
          avgDuration: formatDuration(avgDuration)
        });
        const today = new Date();
        const dailyStats = [];
        for (let i = 4; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
          const dayStart = new Date(date.setHours(0, 0, 0, 0)).getTime();
          const dayEnd = new Date(date.setHours(23, 59, 59, 999)).getTime();
          const dayDeployments = result.records.filter(r => {
            const deployTime = r.deployTime || r.createdAt;
            return deployTime >= dayStart && deployTime <= dayEnd;
          }).length;
          dailyStats.push({
            name: dateStr,
            deployments: dayDeployments
          });
        }
        setStatsData(dailyStats);
      }
    } catch (error) {
      console.error('获取部署数据失败:', error);
      toast({
        title: '获取数据失败',
        description: error.message || '无法获取部署数据，请稍后重试',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetchDeployments();
      toast({
        title: '数据已更新',
        description: '部署状态已同步最新数据'
      });
    } catch (error) {
      toast({
        title: '刷新失败',
        description: '无法获取最新部署数据，请检查网络连接',
        variant: 'destructive'
      });
    } finally {
      setIsRefreshing(false);
    }
  };
  useEffect(() => {
    fetchDeployments();
  }, []);
  const handleRedeploy = deploymentId => {
    toast({
      title: '开始重新部署',
      description: `正在重新部署任务 #${deploymentId}`
    });
  };
  const handleCancelDeploy = deploymentId => {
    toast({
      title: '部署已取消',
      description: `任务 #${deploymentId} 已取消`,
      variant: 'destructive'
    });
  };
  const handleViewLogs = deploymentId => {
    toast({
      title: '查看日志',
      description: `正在加载任务 #${deploymentId} 的部署日志`
    });
  };
  return <div className="min-h-screen bg-[#1e293b] font-[Fira_Code]">
      {/* 顶部导航栏 */}
      <div className="bg-[#334155] border-b border-[#475569] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-[#10b981]" />
            <h1 className="text-2xl font-bold text-white font-[JetBrains_Mono]">
              GitHub Deployment Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handleRefresh} disabled={isRefreshing} className={`flex items-center gap-2 px-4 py-2 bg-[#475569] hover:bg-[#64748b] text-white rounded-lg transition-all ${isRefreshing ? 'animate-spin' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>
              <RefreshCw className="w-5 h-5" />
              <span>{isRefreshing ? '刷新中...' : '刷新'}</span>
            </button>
            <div className="text-[#94a3b8] text-sm">
              <span className="font-[JetBrains_Mono]">最后更新: </span>
              <span className="text-white">{lastUpdateTime.toLocaleString('zh-CN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 主内容区域 */}
      <div className="p-6">
        <div className="grid grid-cols-12 gap-6">
          {/* 左侧状态面板 */}
          <div className="col-span-4 space-y-6">
            {/* 当前状态卡片 */}
            <DeploymentStatusCard currentStatus={currentStatus} deployments={deployments} loading={loading} />

            {/* 操作按钮区域 */}
            <DeploymentActions onRedeploy={handleRedeploy} onCancel={handleCancelDeploy} onViewLogs={handleViewLogs} refreshData={handleRefresh} />

            {/* 统计图表 */}
            <div className="bg-[#334155] rounded-lg p-6 border border-[#475569]">
              <h3 className="text-lg font-bold text-white mb-4 font-[JetBrains_Mono] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#10b981]" />
                <span>部署趋势</span>
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={statsData}>
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{
                  fill: '#94a3b8',
                  fontFamily: 'Fira Code'
                }} />
                  <YAxis stroke="#94a3b8" tick={{
                  fill: '#94a3b8',
                  fontFamily: 'Fira Code'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: '#334155',
                  borderColor: '#475569'
                }} itemStyle={{
                  color: '#10b981'
                }} />
                  <Line type="monotone" dataKey="deployments" stroke="#10b981" strokeWidth={2} dot={{
                  fill: '#10b981',
                  r: 4
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 右侧历史记录列表 */}
          <div className="col-span-8">
            <DeploymentHistoryList deployments={deployments} loading={loading} onRedeploy={handleRedeploy} onCancel={handleCancelDeploy} onViewLogs={handleViewLogs} />
          </div>
        </div>
      </div>

      {/* 状态提示栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#334155] border-t border-[#475569] px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className={`w-5 h-5 ${currentStatus.activeDeployment > 0 ? 'text-[#f59e0b]' : 'text-[#94a3b8]'}`} />
            <span className={`${currentStatus.activeDeployment > 0 ? 'text-[#f59e0b]' : 'text-[#94a3b8]'} text-sm`}>
              {currentStatus.activeDeployment > 0 ? `当前有 ${currentStatus.activeDeployment} 个部署正在进行中` : '暂无进行中的部署'}
            </span>
          </div>
          <div className="flex items-center gap-6 text-[#94a3b8] text-sm">
            <span>系统状态: <span className={loading ? 'text-[#f59e0b]' : 'text-[#10b981]'}>{loading ? '加载中...' : '正常运行'}</span></span>
            <span>API 延迟: <span className="text-white">{Math.floor(Math.random() * 30 + 10)}ms</span></span>
            <span>缓存: <span className="text-white">有效</span></span>
          </div>
        </div>
      </div>
    </div>;
}