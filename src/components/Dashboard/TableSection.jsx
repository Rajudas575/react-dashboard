import { MoreHorizontal, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";

const recentOrder = [
  {
    id: "#3847",
    customer: "Partha Ghosh",
    product: "Samsung Galaxy S11",
    amount: "$1,033",
    status: "completed",
    date: "2025-09-21",
  },
  {
    id: "#3847",
    customer: "Debashish Chattarjee",
    product: "MackBook Pro 16",
    amount: "$2,499",
    status: "completed",
    date: "2025-09-21",
  },
  {
    id: "#3848",
    customer: "Manik Mondal",
    product: "iPhone 15 Pro",
    amount: "$1,299",
    status: "pending",
    date: "2025-09-21",
  },
  {
    id: "#3848",
    customer: "Bikash Pramanik",
    product: "AirPods Pro",
    amount: "$149",
    status: "cancelled",
    date: "2025-09-23",
  },
  {
    id: "#3851",
    customer: "Amit Jaswal",
    product: "iPad Air",
    amount: "$499",
    status: "completed",
    date: "2025-09-23",
  },
  {
    id: "#3851",
    customer: "Bikash Pramanik",
    product: "AirPods Pro",
    amount: "$149",
    status: "completed",
    date: "2025-09-23",
  },
];

const topProducts = [
  {
    name: "MackBook Pro 16",
    sales: 1345,
    revenue: "$3,567,349",
    trend: "up",
    change: "+13%",
  },
  {
    name: "Samsung Galaxy S11",
    sales: 3345,
    revenue: "$2,567,349",
    trend: "up",
    change: "+15%",
  },
  {
    name: "AirPods Pro",
    sales: 1145,
    revenue: "$2,567,349",
    trend: "down",
    change: "+5%",
  },
  {
    name: "iPhone 15 Pro",
    sales: 2145,
    revenue: "$2,567,349",
    trend: "up",
    change: "+8%",
  },
];

const TableSection = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emarald-700 dark:bg-emaral-900/30 dark:text-emarald-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-slate-100 text-slate-700 dark:text-slate-800 dark:text-slate-400";
    }
  };
  return (
    <div className="space-y-6">
      {/* recent Order */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="">
              <div>
                <h3 className="text-lg font-bold text-slate800 dark:text-white">
                  Recent Order
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Latest customer orders
                </p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text=left p-4 text-sm font-semibold text-slate-600">
                  Order Id
                </th>
                <th className="text=left p-4 text-sm font-semibold text-slate-600">
                  Product
                </th>
                <th className="text=left p-4 text-sm font-semibold text-slate-600">
                  Amount
                </th>
                <th className="text=left p-4 text-sm font-semibold text-slate-600">
                  Status
                </th>
                <th className="text=left p-4 text-sm font-semibold text-slate-600">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrder.map((order, index) => {
                return (
                  <tr
                    className="border-b border-slate-200/50 dark:border-slate-700/50
                hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4" key={index}>
                      <span className="text-sm font-medium  text-slate-800 dark:text-white">
                        {order.id}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-slate-800 dark:text-white">
                        {order.customer}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-slate-800 dark:text-white">
                        {order.product}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-slate-800 dark:text-white">
                        {order.amount}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={` text-slate-400 dark:text-slate-500 font-medium text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                        {order.date}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-slate-800 dark:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {/* Top Products */}
      <div
        className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl
      rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-slate-800 dark:text-white">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Top Products
              </h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              best performing products
            </p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>
        {/* Dynamic Data */}
        <div className="p-6 space-y-4">
          {topProducts.map((topProduct, index) => {
            return (
              <div
                className="flex items-center justify-between p-4 rounded-xl
            hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex-1">
                  <h4
                    className="text-sm font-semibold text-slate-800
                    dark:text-white">
                    {topProduct.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {topProduct.sales}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-800 dark:text-white">
                    {topProduct.revenue}
                  </p>
                  <div className="flex items-center space-x-1">
                    {topProduct.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    )}
                    <span
                      className={`text-xs font-medium ${topProduct.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
                      {topProduct.change}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TableSection;
