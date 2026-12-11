/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Devs } from "@utils/constants";
import { Logger } from "@utils/Logger";
import definePlugin from "@utils/types";
import { findByCodeLazy } from "@webpack";
import { AccessibilityStore } from "@webpack/common";

const setZoom: (zoom: number) => void = findByCodeLazy('type:"ACCESSIBILITY_SET_ZOOM"');

const logger = new Logger("CtrlScrollZoom");

const ZOOM_LEVELS = [50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200];

function handleWheel(e: WheelEvent) {
    if (!e.ctrlKey) return;

    e.preventDefault();
    if (e.deltaY === 0) return;

    try {
        const { zoom } = AccessibilityStore;
        const next = e.deltaY < 0
            ? ZOOM_LEVELS.find(level => level > zoom)
            : ZOOM_LEVELS.findLast(level => level < zoom);

        if (next != null) setZoom(next);
    } catch (err) {
        logger.error("Failed to change zoom", err);
    }
}

export default definePlugin({
    name: "CtrlScrollZoom",
    description: "Zoom in and out with Ctrl + mouse wheel",
    authors: [Devs.IamSwan],

    start() {
        window.addEventListener("wheel", handleWheel, { passive: false });
    },

    stop() {
        window.removeEventListener("wheel", handleWheel);
    }
});
