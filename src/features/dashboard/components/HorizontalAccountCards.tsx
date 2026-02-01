import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Activity } from "lucide-react";
import { useAuthStore } from "../../../store/authStore";
import { Modal } from "../../../components/ui/Modal";
import { AccountCard } from "./AccountCard";

interface HorizontalAccountCardsProps {
  onAccountSelect: (accountId: string) => void;
  selectedAccountId: string | null;
}

export const HorizontalAccountCards: React.FC<HorizontalAccountCardsProps> = ({
  onAccountSelect,
  selectedAccountId,
}) => {
  const { user } = useAuthStore();
  const accounts = user?.accounts || [];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isCreateAccountOpen, setIsCreateAccountOpen] = useState(false);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl mb-8">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Account Overview
        </h3>
      </div>
      <div className="p-4">
        <div className="relative">
          {showLeftArrow && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          )}

          {showRightArrow && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          )}

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto space-x-4 pb-6 p-4 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {accounts.map((account: any) => (
              <AccountCard
                key={account.id}
                account={account}
                isSelected={selectedAccountId === account.id}
                onClick={() => onAccountSelect(account.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isCreateAccountOpen}
        onClose={() => setIsCreateAccountOpen(false)}
        title="Open New Account"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Form submitted");
            setIsCreateAccountOpen(false);
          }}
        >
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Fill in the details to open a new account.
            </p>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Account Type
              </label>
              <select className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all">
                <option value="savings">Savings Account</option>
                <option value="fixed">Fixed Deposit</option>
                <option value="loan">Loan Account</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Initial Deposit (ETB)
              </label>
              <input
                type="number"
                placeholder="e.g. 1000"
                className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300 flex items-start gap-2">
              <Activity className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p>
                Your request will be reviewed by an admin. You will be notified
                once approved.
              </p>
            </div>

            <div className="flex justify-end pt-4 gap-3">
              <button
                type="button"
                onClick={() => setIsCreateAccountOpen(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
              >
                Submit Request
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};
