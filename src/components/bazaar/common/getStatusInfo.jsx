export const getStatusInfo = (status, date) => {
  switch (status) {
    case "completed":
      return {
        message: `Order completed on: ${date}`,
        style: "bg-[#F1FFF2] text-[#5EC064]",
      };
    case "cancelled":
      return {
        message: `Order canceled on: ${date}`,
        style: "bg-[#FFE7E4] text-[#EB4143]",
      };
    default:
      return {
        message: `Order accepted on: ${date}`,
        style: "bg-[#FFF1DC] text-[#FF7A00]",
      };
  }
};
