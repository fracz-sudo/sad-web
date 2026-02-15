"use client";

import { Check, X, Clock, AlertCircle } from "lucide-react";

type HarvestState = "open" | "closed" | "ripening";

interface CropStatus {
    name: string;
    state: HarvestState;
    note?: string;
}

const crops: CropStatus[] = [
    { name: "Jahody", state: "open", note: "Samosběr 8:00 - 18:00" },
    { name: "Česnek", state: "closed", note: "Vyprodáno" },
    { name: "Švestky", state: "ripening", note: "Předpoklad: Září" },
];

export default function HarvestStatus() {
    return (
        <div className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-6 font-serif text-2xl font-bold text-plum-950">
                Stav úrody
            </h2>
            <div className="space-y-4">
                {crops.map((crop) => (
                    <div
                        key={crop.name}
                        className="flex items-center justify-between rounded-xl border border-plum-50 bg-plum-50/30 p-4"
                    >
                        <div className="flex items-center gap-4">
                            <StatusIcon state={crop.state} />
                            <div>
                                <p className="font-serif text-lg font-bold text-plum-900">
                                    {crop.name}
                                </p>
                                {crop.note && (
                                    <p className="text-xs text-plum-500">{crop.note}</p>
                                )}
                            </div>
                        </div>
                        <StatusBadge state={crop.state} />
                    </div>
                ))}
            </div>
            <p className="mt-6 text-xs text-plum-400">
                Aktualizováno: Dnes v 08:00
            </p>
        </div>
    );
}

function StatusIcon({ state }: { state: HarvestState }) {
    switch (state) {
        case "open":
            return (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-harvest-100 text-harvest-600">
                    <Check className="h-6 w-6" />
                </div>
            );
        case "closed":
            return (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-strawberry-100 text-strawberry-600">
                    <X className="h-6 w-6" />
                </div>
            );
        case "ripening":
            return (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-garlic-200 text-garlic-600">
                    <Clock className="h-6 w-6" />
                </div>
            );
    }
}

function StatusBadge({ state }: { state: HarvestState }) {
    switch (state) {
        case "open":
            return (
                <span className="rounded-full bg-harvest-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Otevřeno
                </span>
            );
        case "closed":
            return (
                <span className="rounded-full bg-strawberry-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Zavřeno
                </span>
            );
        case "ripening":
            return (
                <span className="rounded-full bg-garlic-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Dozrává
                </span>
            );
    }
}
