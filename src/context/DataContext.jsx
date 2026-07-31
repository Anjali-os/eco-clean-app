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
        const fallbackResponse = pickRandomAiResponse();
        const availableCollector = collectors.find((collector) => collector.status === 'Available');

        const assignedCollectorId = availableCollector ? availableCollector.id : null;
        const assignedCollectorName = availableCollector ? availableCollector.name : null;
        const status = availableCollector ? 'Assigned' : 'Pending';
        const statusLabel = availableCollector ? `Assigned to ${availableCollector.name}` : 'Pending assignment';
        const wasteType = reportPayload?.wasteType || fallbackResponse.wasteType;
        const wasteSize = reportPayload?.wasteSize || fallbackResponse.wasteSize;
        const priority = reportPayload?.priority || fallbackResponse.priority;
        const recommendation = reportPayload?.aiSuggestions || reportPayload?.recommendation || fallbackResponse.recommendation;

        const report = {
            id,
            title: reportPayload?.title || 'New garbage report',
            image: reportPayload?.image,
            location: reportPayload?.location,
            wasteType,
            wasteSize,
            priority,
            recommendation,
            status,
            statusLabel,
            assignedCollectorId,
            assignedCollectorName,
            reportedById: reportPayload?.reportedById,
            reportedByName: reportPayload?.reportedByName,
            notes: reportPayload?.notes,
            timestamp: new Date().toISOString(),
            afterImage: null,
            duplicateCount: 1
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

    const mergeDuplicate = (reportId) => {
        let mergedReport = null;

        setReports((prev) =>
            prev.map((report) => {
                if (report.id !== reportId) return report;

                const nextPriorityOrder = ['Low', 'Medium', 'High', 'Critical'];
                const currentIndex = nextPriorityOrder.indexOf(report.priority);
                const nextPriority = currentIndex >= 0 && currentIndex < nextPriorityOrder.length - 1
                    ? nextPriorityOrder[currentIndex + 1]
                    : report.priority;

                mergedReport = {
                    ...report,
                    duplicateCount: (report.duplicateCount || 1) + 1,
                    priority: nextPriority
                };
                return mergedReport;
            })
        );

        return mergedReport;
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

    const updateReportStatus = (reportId, nextStatus, afterImage = null) => {
        let completedCollectorId = null;

        setReports((prev) =>
            prev.map((report) => {
                if (report.id !== reportId) return report;

                const updated = { ...report, status: nextStatus };
                if (afterImage) {
                    updated.afterImage = afterImage;
                }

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

                if (nextStatus === 'Completed' && report.assignedCollectorId) {
                    completedCollectorId = report.assignedCollectorId;
                }

                return updated;
            })
        );

        if (completedCollectorId) {
            setCollectors((prev) =>
                prev.map((collector) =>
                    collector.id === completedCollectorId
                        ? { ...collector, status: 'Available', completedTasks: collector.completedTasks + 1 }
                        : collector
                )
            );
        }
    };

    const autoAssignAllPending = () => {
        const pendingReports = reports.filter((item) => item.status === 'Pending');
        const assignedCollectorIds = [];

        pendingReports.forEach((report) => {
            const collector = collectors.find(
                (item) => item.status === 'Available' && !assignedCollectorIds.includes(item.id)
            );

            if (collector) {
                assignedCollectorIds.push(collector.id);
            }
        });

        if (!assignedCollectorIds.length) return 0;

        setReports((prev) =>
            prev.map((report) => {
                if (report.status !== 'Pending') return report;
                const collector = collectors.find(
                    (item) => item.id === assignedCollectorIds.find((id) => id === report.assignedCollectorId)
                );
                if (!collector) {
                    const nextCollector = collectors.find(
                        (item) => item.status === 'Available' && !assignedCollectorIds.includes(item.id)
                    );
                    if (!nextCollector) return report;
                    return {
                        ...report,
                        assignedCollectorId: nextCollector.id,
                        assignedCollectorName: nextCollector.name,
                        status: 'Assigned',
                        statusLabel: `Assigned to ${nextCollector.name}`
                    };
                }
                return {
                    ...report,
                    assignedCollectorId: collector.id,
                    assignedCollectorName: collector.name,
                    status: 'Assigned',
                    statusLabel: `Assigned to ${collector.name}`
                };
            })
        );

        setCollectors((prev) =>
            prev.map((collector) =>
                assignedCollectorIds.includes(collector.id)
                    ? { ...collector, status: 'On Task' }
                    : collector
            )
        );

        return assignedCollectorIds.length;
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
                mergeDuplicate,
                assignCollector,
                updateReportStatus,
                addAfterImage,
                autoAssignAllPending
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
