import type { AddressOption, DeliveryOption, EntityId, MemberCard, MemberProfile } from "../types/domain";
import { fetchDeliveryPage, fetchPickAddrPage } from "./fulfillment";
import { requestData } from "../utils/request";

export async function fetchCurrentProfile() {
  return requestData<MemberProfile>({
    url: "/flower/userInformation",
    method: "GET"
  });
}

export async function fetchMemberLevels() {
  return requestData<Array<Record<string, string>>>({
    url: "/flowerApplet/level/tree",
    method: "GET"
  });
}

export async function fetchMemberPrivilege(id: number) {
  return requestData<MemberCard>({
    url: `/flowerApplet/levelPrivilege/privilege/${id}`,
    method: "GET"
  });
}

export async function fetchUserAddresses(userId: EntityId) {
  const result = await fetchPickAddrPage({ userId, pageNum: 1, pageSize: 20 });
  return result.rows as AddressOption[];
}

export async function fetchDeliveryOptions() {
  const result = await fetchDeliveryPage({ pageNum: 1, pageSize: 20 });
  return result.rows as DeliveryOption[];
}
