/**
 * This file is part of the Hanefi Turkoz - ext-calendar - EspoCRM extension.
 *
 * Hanefi Turkoz - hanefi.turkoz@gmail.com
 * Copyright (C) 2026 - * Hanefi Turkoz
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * The interactive user interfaces in modified source and object code versions
 * of this program must display Appropriate Legal Notices, as required under
 * Section 5 of the GNU Affero General Public License version 3.
 */

/**
 * @module ext-calendar:helpers/calendar/calendar-constants
 */

/**
 * Supported PDF page formats, in points (`[width, height]`).
 *
 * Keys follow the `<FORMAT>_<ORIENTATION>` convention used by
 * `CalendarPreferences.getPageFormat()`.
 *
 * @type {Object<string, [number, number]>}
 */
export const PAGE_FORMAT = {
    A3_LANDSCAPE: [1191, 842],
    A3_PORTRAIT: [842, 1191],

    A4_LANDSCAPE: [842, 595],
    A4_PORTRAIT: [595, 842],
};

/**
 * Default PDF page format, used when no valid preference is set.
 *
 * @type {[number, number]}
 */
export const DEFAULT_PAGE_FORMAT = PAGE_FORMAT.A4_LANDSCAPE;

/**
 * Default export grouping all constants.
 */
export default {
    PAGE_FORMAT,
    DEFAULT_PAGE_FORMAT,
};