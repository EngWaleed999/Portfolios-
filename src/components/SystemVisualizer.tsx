import React, { useState,  } from 'react';
import { Shield, Lock, Unlock, Play, CheckCircle2, RefreshCw } from 'lucide-react';

interface LogEntry {
  id: number;
  time: string;
  source: 'CLIENT' | 'REDIS' | 'HANGFIRE' | 'KERNEL';
  message: string;
  type: 'info' | 'success' | 'warn';
}

export const SystemVisualizer: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [lockStatus, setLockStatus] = useState<'IDLE' | 'ACQUIRING' | 'LOCKED' | 'PROCESSING' | 'RELEASED'>('IDLE');
  const [activeToken, setActiveToken] = useState<string>('0x7F...A1');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      time: '18:24:01',
      source: 'REDIS',
      message: 'Redis Cluster Ready: DB 0 listening at 127.0.0.1:6379',
      type: 'info'
    },
    {
      id: 2,
      time: '18:24:02',
      source: 'HANGFIRE',
      message: 'Worker pool initialized: 8 threads standing by',
      type: 'info'
    }
  ]);

  const addLog = (source: LogEntry['source'], message: string, type: LogEntry['type'] = 'info') => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    setLogs((prev) => [...prev.slice(-4), { id: Date.now() + Math.random(), time: timeStr, source, message, type }]);
  };

  const triggerSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setProgress(0);
    const generatedToken = '0x' + Math.random().toString(16).substring(2, 8).toUpperCase();
    setActiveToken(generatedToken);

    // Step 1: Request Arrived
    setLockStatus('ACQUIRING');
    addLog('CLIENT', `POST /api/v1/media/process { resourceId: "res_982" }`, 'info');

    // Step 2: Acquire Lock
    setTimeout(() => {
      setLockStatus('LOCKED');
      addLog('REDIS', `SET lock:res_982 ${generatedToken} NX PX 10000 -> OK (Atomic Lock Acquired)`, 'success');
      
      // Step 3: Hangfire Dispatched
      setTimeout(() => {
        setLockStatus('PROCESSING');
        addLog('HANGFIRE', `Enqueued Job #8942: [Download & Sanitize Stream]`, 'info');
        
        let cur = 0;
        const interval = setInterval(() => {
          cur += 25;
          setProgress(cur);
          if (cur >= 100) {
            clearInterval(interval);
            // Step 4: Lua Script Release
            addLog('REDIS', `EVAL "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end" -> 1 (Safe Release)`, 'success');
            setLockStatus('RELEASED');
            
            setTimeout(() => {
              setLockStatus('IDLE');
              setIsRunning(false);
              addLog('CLIENT', `HTTP 200 OK: Processed with 0 Race Conditions`, 'info');
            }, 1000);
          }
        }, 300);
      }, 700);
    }, 700);
  };

  return (
    <div
      style={{
        background: 'rgba(15, 20, 32, 0.95)',
        border: '1px solid var(--border-accent)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md), 0 0 30px rgba(0, 210, 255, 0.08)',
        direction: 'ltr',
        textAlign: 'left'
      }}
    >
      {/* Visualizer Header */}
      <div
        style={{
          background: 'rgba(23, 30, 48, 0.8)',
          padding: '0.75rem 1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            redis_distributed_locking.cs
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              background: lockStatus === 'LOCKED' || lockStatus === 'PROCESSING' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
              border: `1px solid ${lockStatus === 'LOCKED' || lockStatus === 'PROCESSING' ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: lockStatus === 'LOCKED' || lockStatus === 'PROCESSING' ? 'var(--accent-emerald)' : 'var(--text-muted)'
            }}
          >
            {lockStatus === 'LOCKED' || lockStatus === 'PROCESSING' ? <Lock size={12} /> : <Unlock size={12} />}
            {lockStatus}
          </span>
        </div>
      </div>

      {/* Visual State Board */}
      <div style={{ padding: '1.25rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}
        >
          {/* Node 1: Redis Mutex */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: `1px solid ${lockStatus === 'LOCKED' || lockStatus === 'PROCESSING' ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>MUTEX LOCK</span>
              <Shield size={14} color="var(--accent-cyan)" />
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-pure)', fontFamily: 'var(--font-mono)' }}>
              SET NX {lockStatus === 'IDLE' ? 'NULL' : activeToken}
            </div>
          </div>

          {/* Node 2: Hangfire Worker */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: `1px solid ${lockStatus === 'PROCESSING' ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>WORKER #04</span>
              <RefreshCw size={14} className={lockStatus === 'PROCESSING' ? 'animate-spin' : ''} color="var(--accent-emerald)" />
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-pure)', fontFamily: 'var(--font-mono)' }}>
              {lockStatus === 'PROCESSING' ? `EXEC: ${progress}%` : 'STANDBY'}
            </div>
          </div>

          {/* Node 3: Race Condition Shield */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>CONCURRENCY</span>
              <CheckCircle2 size={14} color="#10B981" />
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#10B981', fontFamily: 'var(--font-mono)' }}>
              0 COLLISIONS
            </div>
          </div>
        </div>

        {/* Action Trigger */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
          <button
            onClick={triggerSimulation}
            disabled={isRunning}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              background: isRunning ? 'var(--bg-surface-elevated)' : 'linear-gradient(135deg, #00d2ff 0%, #0084ff 100%)',
              color: isRunning ? 'var(--text-muted)' : '#030a16',
              fontWeight: 700,
              fontSize: '0.85rem',
              border: 'none',
              cursor: isRunning ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-mono)'
            }}
          >
            <Play size={14} fill={isRunning ? 'none' : '#030a16'} />
            {isRunning ? 'EXECUTING PIPELINE...' : 'SIMULATE CONCURRENT REQUEST'}
          </button>

          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            Atomic SET NX + Lua Verified Release
          </span>
        </div>

        {/* Console Logs */}
        <div
          style={{
            background: '#07090F',
            borderRadius: '6px',
            padding: '0.75rem 1rem',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            lineHeight: 1.6
          }}
        >
          {logs.map((log) => (
            <div key={log.id} style={{ display: 'flex', gap: '0.65rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>[{log.time}]</span>
              <span
                style={{
                  color:
                    log.source === 'REDIS'
                      ? 'var(--accent-cyan)'
                      : log.source === 'HANGFIRE'
                      ? 'var(--accent-emerald)'
                      : '#F59E0B',
                  fontWeight: 600
                }}
              >
                [{log.source}]
              </span>
              <span
                style={{
                  color: log.type === 'success' ? '#10B981' : log.type === 'warn' ? '#F59E0B' : 'var(--text-secondary)'
                }}
              >
                {log.message}
              </span>
            </div>
          ))}
          <div style={{ display: 'inline-block', width: '6px', height: '14px', background: 'var(--accent-cyan)' }} className="blink" />
        </div>
      </div>
    </div>
  );
};
