import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface Alert {
  id: string;
  type: 'motion' | 'intrusion' | 'object_detection' | 'system' | 'connection';
  severity: 'low' | 'medium' | 'high' | 'critical';
  cameraId: string;
  message: string;
  timestamp: Date;
  previewImage?: string;
  isAcknowledged: boolean;
  isResolved: boolean;
  actionsTaken: string[];
}

export interface AlertState {
  // Alerts
  alerts: Alert[];
  unreadAlerts: number;
  activeAlertId: string | null;
  
  // Filters
  severityFilter: Alert['severity'] | 'all';
  typeFilter: Alert['type'] | 'all';
  showAcknowledged: boolean;
  
  // Actions
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'isAcknowledged' | 'isResolved' | 'actionsTaken'>) => void;
  removeAlert: (alertId: string) => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string, action?: string) => void;
  clearAllAlerts: () => void;
  
  // Filter Actions
  setSeverityFilter: (filter: AlertState['severityFilter']) => void;
  setTypeFilter: (filter: AlertState['typeFilter']) => void;
  setShowAcknowledged: (show: boolean) => void;
  setActiveAlert: (alertId: string | null) => void;
  
  // Utility
  getFilteredAlerts: () => Alert[];
  getAlertStats: () => {
    total: number;
    unread: number;
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

const useAlertStore = create<AlertState>()(
  devtools(
    (set, get) => ({
      // Initial State
      alerts: [],
      unreadAlerts: 0,
      activeAlertId: null,
      severityFilter: 'all',
      typeFilter: 'all',
      showAcknowledged: false,

      // Alert Actions
      addAlert: (alertData) => set((state) => {
        const newAlert: Alert = {
          ...alertData,
          id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date(),
          isAcknowledged: false,
          isResolved: false,
          actionsTaken: []
        };

        const newAlerts = [...state.alerts, newAlert];
        const unreadCount = newAlerts.filter(a => !a.isAcknowledged).length;

        return {
          alerts: newAlerts,
          unreadAlerts: unreadCount
        };
      }),

      removeAlert: (alertId) => set((state) => {
        const newAlerts = state.alerts.filter(alert => alert.id !== alertId);
        const unreadCount = newAlerts.filter(a => !a.isAcknowledged).length;
        
        return {
          alerts: newAlerts,
          unreadAlerts: unreadCount,
          activeAlertId: state.activeAlertId === alertId ? null : state.activeAlertId
        };
      }),

      acknowledgeAlert: (alertId) => set((state) => {
        const updatedAlerts = state.alerts.map(alert =>
          alert.id === alertId 
            ? { ...alert, isAcknowledged: true }
            : alert
        );
        
        const unreadCount = updatedAlerts.filter(a => !a.isAcknowledged).length;

        return {
          alerts: updatedAlerts,
          unreadAlerts: unreadCount,
          activeAlertId: state.activeAlertId === alertId ? null : state.activeAlertId
        };
      }),

      resolveAlert: (alertId, action) => set((state) => {
        const updatedAlerts = state.alerts.map(alert =>
          alert.id === alertId 
            ? { 
                ...alert, 
                isResolved: true,
                actionsTaken: action 
                  ? [...alert.actionsTaken, action]
                  : alert.actionsTaken
              }
            : alert
        );

        return {
          alerts: updatedAlerts
        };
      }),

      clearAllAlerts: () => set({
        alerts: [],
        unreadAlerts: 0,
        activeAlertId: null
      }),

      // Filter Actions
      setSeverityFilter: (filter) => set({ severityFilter: filter }),
      setTypeFilter: (filter) => set({ typeFilter: filter }),
      setShowAcknowledged: (show) => set({ showAcknowledged: show }),
      setActiveAlert: (alertId) => set({ activeAlertId: alertId }),

      // Utility Getters
      getFilteredAlerts: () => {
        const state = get();
        return state.alerts.filter(alert => {
          const severityMatch = state.severityFilter === 'all' || alert.severity === state.severityFilter;
          const typeMatch = state.typeFilter === 'all' || alert.type === state.typeFilter;
          const acknowledgedMatch = state.showAcknowledged || !alert.isAcknowledged;
          
          return severityMatch && typeMatch && acknowledgedMatch;
        });
      },

      getAlertStats: () => {
        const state = get();
        const alerts = state.alerts;
        
        return {
          total: alerts.length,
          unread: alerts.filter(a => !a.isAcknowledged).length,
          critical: alerts.filter(a => a.severity === 'critical').length,
          high: alerts.filter(a => a.severity === 'high').length,
          medium: alerts.filter(a => a.severity === 'medium').length,
          low: alerts.filter(a => a.severity === 'low').length
        };
      }
    }),
    {
      name: 'alert-store'
    }
  )
);

export default useAlertStore;