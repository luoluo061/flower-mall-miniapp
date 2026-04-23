"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const member_1 = require("../../api/member");
Page({
    data: {
        profile: null,
        levels: [],
        privilege: null
    },
    onShow() {
        this.loadMember();
    },
    async loadMember() {
        try {
            const profile = await (0, member_1.fetchCurrentProfile)();
            const levels = await (0, member_1.fetchMemberLevels)();
            const privilege = profile.memberLevelId ? await (0, member_1.fetchMemberPrivilege)(profile.memberLevelId) : null;
            this.setData({ profile, levels, privilege });
        }
        catch (_error) {
            this.setData({
                levels: [],
                privilege: null
            });
        }
    }
});
