import moment from "moment";
import type { MomentInput } from "moment";

export const isDate = (value: MomentInput): boolean => {
  if (!value) {
    return false;
  }

  return moment(value).isValid();
};
