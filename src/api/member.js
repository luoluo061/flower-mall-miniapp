"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCurrentProfile = fetchCurrentProfile;
exports.fetchMemberLevels = fetchMemberLevels;
exports.fetchMemberPrivilege = fetchMemberPrivilege;
exports.fetchUserAddresses = fetchUserAddresses;
exports.fetchDeliveryOptions = fetchDeliveryOptions;
const fulfillment_1 = require("./fulfillment");
const request_1 = require("../utils/request");
async function fetchCurrentProfile() {
    return (0, request_1.requestData)({
        url: "/flower/userInformation",
        method: "GET"
    });
}
async function fetchMemberLevels() {
    return (0, request_1.requestData)({
        url: "/flowerApplet/level/tree",
        method: "GET"
    });
}
async function fetchMemberPrivilege(id) {
    return (0, request_1.requestData)({
        url: `/flowerApplet/levelPrivilege/privilege/${id}`,
        method: "GET"
    });
}
async function fetchUserAddresses(userId) {
    const result = await (0, fulfillment_1.fetchPickAddrPage)({ userId, pageNum: 1, pageSize: 20 });
    return result.rows;
}
async function fetchDeliveryOptions() {
    const result = await (0, fulfillment_1.fetchDeliveryPage)({ pageNum: 1, pageSize: 20 });
    return result.rows;
}
