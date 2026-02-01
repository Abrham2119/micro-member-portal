import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface AccountCardProps {
  account: any;
  onClick: () => void;
  isSelected?: boolean;
}

export const AccountCard = ({ account, onClick, isSelected }: AccountCardProps) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={`relative rounded-2xl w-[400px] h-[250px] p-8 cursor-pointer flex-shrink-0 shadow-lg group overflow-hidden transition-all duration-300 ${isSelected ? "ring-4 ring-offset-2 ring-[#7EC34F] shadow-none" : ""
        }`}
      onClick={onClick}
      style={{
        backgroundImage: `url('/assets/account_background.svg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Top Row: Type and Status */}
      <div className="flex justify-between items-start mb-6">
        <div className="text-white">
          <h3 className="text-xl font-bold tracking-tight">
            {account.account_type?.name || account.number}
          </h3>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30">
          <span className="text-xs font-semibold text-white capitalize">
            {account.status === "approved" ? "Active" : account.status}
          </span>
        </div>
      </div>

      {/* Middle: Balance Section */}
      <div className="mt-2 text-white/90">
        <p className="text-xs opacity-70 mb-1">Total Balance</p>
        <div className="flex items-center gap-3">
          <h2 className="text-3xl font-bold tracking-tight">
            {isVisible ? account.balance?.toLocaleString() : "****"}
            <span className="text-lg ml-1 text-[#7EC34F]">ETB</span>
          </h2>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsVisible(!isVisible);
            }}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
            title={isVisible ? "Hide balance" : "Show balance"}
          >
            {isVisible ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
      {/* Bottom Row: Masked Number and Brand Icon */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
        <p className="text-sm font-medium text-white/80 tracking-widest">
          <span className="text-[#7EC34F]">Account</span> **{" "}
          {account.number?.slice(-3) || "000"}
        </p>
      </div>
    </div>
  );
};
