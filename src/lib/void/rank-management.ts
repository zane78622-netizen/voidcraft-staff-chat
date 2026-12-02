// Display choices only; set_member_rank independently enforces every permission.
export function canManageMember(isOwner: boolean, canManage: boolean, self: boolean, targetWeight: number, ownWeight: number) {
  return !self && (isOwner || (canManage && targetWeight < ownWeight));
}

export function canGrantRank(isOwner: boolean, rankWeight: number, ownWeight: number) {
  return isOwner || rankWeight < ownWeight;
}