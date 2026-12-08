"use strict";

/**
 * dateIsValid
 * Check if a date is invalid or not.
 *
 * @name dateIsValid
 * @function
 * @param {Date | ISOString} date The input date.
 * @returns {Boolean} `true` if the date is valid, `false` otherwise.
 */
module.exports = function dateIsValid (date) {
    let time = NaN;

    if (date instanceof Date) {
        time = date.getTime();
    } else if (typeof date === "string") {
        time = Date.parse(date);
    } else if (date && typeof date.getTime === "function") {
        // Date-like objects (e.g. dates coming from another realm)
        time = date.getTime();
    }

    return !Number.isNaN(time);
};
