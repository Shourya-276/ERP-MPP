import React from 'react';

interface DetailItemProps {
    label: string;
    value: React.ReactNode;
    icon?: React.ReactNode;
}

const DetailItem = ({ label, value, icon }: DetailItemProps) => {
    if (!value || value === '' || value === 'N/A') return null;

    return (
        <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
            <div className="flex items-center gap-2">
                {icon && <span className="text-slate-400">{icon}</span>}
                <p className="font-semibold text-slate-900 truncate">{value}</p>
            </div>
        </div>
    );
};

export default DetailItem;
