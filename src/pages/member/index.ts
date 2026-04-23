import { fetchCurrentProfile, fetchMemberLevels, fetchMemberPrivilege } from "../../api/member";
import type { MemberCard, MemberProfile } from "../../types/domain";

Page({
  data: {
    profile: null as MemberProfile | null,
    levels: [] as Array<Record<string, string>>,
    privilege: null as MemberCard | null
  },
  onShow() {
    this.loadMember();
  },
  async loadMember() {
    try {
      const profile = await fetchCurrentProfile();
      const levels = await fetchMemberLevels();
      const privilege = profile.memberLevelId ? await fetchMemberPrivilege(profile.memberLevelId) : null;
      this.setData({ profile, levels, privilege });
    } catch (_error) {
      this.setData({
        levels: [],
        privilege: null
      });
    }
  }
});
