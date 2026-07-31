import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { analyticsSummary, initialReports, mockAiResponses, mockCollectors, mockUsers } from '../data/mockData';

const DataContext = createContext(null);
const STORAGE_KEY = 'eco_clean_app_data';

const getPersistedState = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const pickRandomAiResponse = () => {
    const index = Math.floor(Math.random() * mockAiResponses.length);
    return mockAiResponses[index];
};

const createId = () => `CMP-${Math.floor(1000 + Math.random() * 9000)}`;

export const DataProvider = ({ children }) => {
    const persisted = getPersistedState();
    const [reports, setReports] = useState(persisted?.reports ?? initialReports);
    const [collectors, setCollectors] = useState(persisted?.collectors ?? mockCollectors);
    const [users, setUsers] = useState(persisted?.users ?? mockUsers);

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ reports, collectors, users })
        );
    }, [reports, collectors, users]);

    const addReport = (reportPayload) => {
        const id = createId();
        const response = pickRandomAiResponse();
        const availableCollector = collectors.find((collector) => collector.status === 'Available');

        const assignedCollectorId = availableCollector ? availableCollector.id : null;
        const assignedCollectorName = availableCollector ? availableCollector.name : null;
        const status = availableCollector ? 'Assigned' : 'Pending';
        const statusLabel = availableCollector ? `Assigned to ${availableCollector.name}` : 'Pending assignment';

        const report = {
            id,
            title: reportPayload.title || 'New garbage report',
            image: reportPayload.image,
            location: reportPayload.location,
            wasteType: response.wasteType,
            wasteSize: response.wasteSize,
            priority: response.priority,
            recommendation: response.recommendation,
            status,
            statusLabel,
            assignedCollectorId,
            assignedCollectorName,
            reportedById: reportPayload.reportedById,
            reportedByName: reportPayload.reportedByName,
            notes: reportPayload.notes,
            timestamp: new Date().toISOString(),
            afterImage: null
        };

        setReports((prev) => [report, ...prev]);

        if (availableCollector) {
            setCollectors((prev) =>
                prev.map((collector) =>
                    collector.id === availableCollector.id
                        ? { ...collector, status: 'On Task', completedTasks: collector.completedTasks }
                        : collector
                )
            );
        }

        return report;
    };

    const assignCollector = (reportId, collectorId) => {
        const collector = collectors.find((item) => item.id === collectorId);
        if (!collector) return null;

        setReports((prev) =>
            prev.map((report) =>
                report.id === reportId
                    ? {
                        ...report,
                        assignedCollectorId: collector.id,
                        assignedCollectorName: collector.name,
                        status: 'Assigned',
                        statusLabel: `Assigned to ${collector.name}`
                    }
                    : report
            )
        );

        setCollectors((prev) =>
            prev.map((item) =>
                item.id === collectorId ? { ...item, status: 'On Task' } : item
            )
        );
    };

    const updateReportStatus = (reportId, nextStatus) => {
        setReports((prev) =>
            prev.map((report) => {
                if (report.id !== reportId) return report;

                const updated = { ...report, status: nextStatus };
                switch (nextStatus) {
                    case 'In Progress':
                        updated.statusLabel = 'Cleanup in progress';
                        break;
                    case 'Completed':
                        updated.statusLabel = 'Cleanup completed';
                        break;
                    default:
                        updated.statusLabel = report.statusLabel;
                }
                return updated;
            })
        );

        const report = reports.find((item) => item.id === reportId);
        if (report?.assignedCollectorId && nextStatus === 'Completed') {
            setCollectors((prev) =>
                prev.map((collector) =>
                    collector.id === report.assignedCollectorId
                        ? { ...collector, status: 'Available', completedTasks: collector.completedTasks + 1 }
                        : collector
                )
            );
        }
    };

    const addAfterImage = (reportId, imageUrl) => {
        setReports((prev) =>
            prev.map((report) =>
                report.id === reportId
                    ? {
                        ...report,
                        afterImage: imageUrl,
                        status: 'Completed',
                        statusLabel: 'Cleanup completed'
                    }
                    : report
            )
        );

        const report = reports.find((item) => item.id === reportId);
        if (report?.assignedCollectorId) {
            setCollectors((prev) =>
                prev.map((collector) =>
                    collector.id === report.assignedCollectorId
                        ? { ...collector, status: 'Available', completedTasks: collector.completedTasks + 1 }
                        : collector
                )
            );
        }
    };

    const statusCounts = useMemo(() => {
        return {
            pending: reports.filter((item) => item.status === 'Pending').length,
            assigned: reports.filter((item) => item.status === 'Assigned').length,
            inProgress: reports.filter((item) => item.status === 'In Progress').length,
            completed: reports.filter((item) => item.status === 'Completed').length,
            total: reports.length
        };
    }, [reports]);

    const openReports = useMemo(() => reports.filter((item) => item.status !== 'Completed'), [reports]);

    return (
        <DataContext.Provider
            value={{
                reports,
                collectors,
                users,
                analytics: analyticsSummary,
                statusCounts,
                openReports,
                addReport,
                assignCollector,
                updateReportStatus,
                addAfterImage
            }}
        >
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
};
