import {
    Activity,
    Banknote,
    Calendar,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    Eye,
    EyeOff,
    FileText,
    Heart,
    Mail,
    MapPin,
    Phone,
    PieChart,
    User,
    Users,
    Wallet
} from "lucide-react";
import React, { Suspense, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Badge } from '../../components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { Skeleton } from '../../components/ui/Skeleton';
import { useAuthStore } from '../../store/authStore';


const ProfileImage = ({ src, alt, className }: any) => (

    <img src={src} alt={alt} className={className} />
);

interface AccountCardProps {
    account: any;
    onClick: () => void;
    isSelected?: boolean;
}

const AccountCard = ({ account, onClick, isSelected }: AccountCardProps) => {
    const [isVisible, setIsVisible] = useState(false);


    return (
        <div
            className={`relative rounded-2xl w-[400px] h-[250px] p-8 cursor-pointer flex-shrink-0 shadow-lg group overflow-hidden transition-all duration-300 ${isSelected ? 'ring-4 ring-offset-2 ring-[#7EC34F] shadow-none' : ''
                }`}
            onClick={onClick}
            style={{
                backgroundImage: `url('/assets/account_background.svg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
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
                        {account.status === 'approved' ? 'Active' : account.status}
                    </span>
                </div>
            </div>

            {/* Middle: Balance Section */}
            <div className="mt-2 text-white/90">
                <p className="text-xs opacity-70 mb-1">Total Balance</p>
                <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-bold tracking-tight">
                        {isVisible ? account.balance?.toLocaleString() : '****'}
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
                        {isVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                </div>
            </div>
            {/* Bottom Row: Masked Number and Brand Icon */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <p className="text-sm font-medium text-white/80 tracking-widest">
                    <span className="text-[#7EC34F]">Account</span> ** {account.number?.slice(-3) || '000'}
                </p>
            </div>
        </div>
    );
};


interface HorizontalAccountCardsProps {
    onAccountSelect: (accountId: string) => void;
    selectedAccountId: string | null;
}

const HorizontalAccountCards: React.FC<HorizontalAccountCardsProps> = ({ onAccountSelect, selectedAccountId }) => {
    const { user } = useAuthStore();
    const accounts = user?.accounts || [];
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const [isCreateAccountOpen, setIsCreateAccountOpen] = useState(false);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    console.log("testing user for dashboard", user
    )



    return (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl mb-8">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Account Overview
                </h3>
                {/* <Tooltip content="Open a new savings or loan account">
                    <button
                        onClick={handleCreateAccount}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-900 text-white hover:bg-primary-800 transition-colors text-sm"
                        title="Create New Account"
                    >
                        <CirclePlus className="w-4 h-4" />
                        <span>Create Account</span>
                    </button>
                </Tooltip> */}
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
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {accounts.map((account: any) => (
                            <AccountCard
                                key={account.id}
                                account={account}
                                isSelected={selectedAccountId === account.id}
                                onClick={() => onAccountSelect(account.id)}
                            />
                        ))}


                        {/* <div
                            className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl min-w-[280px] p-5 px-6 flex-shrink-0 flex flex-col items-center justify-center cursor-pointer hover:border-primary-900 dark:hover:border-primary-500 transition-all duration-300 hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                            onClick={handleCreateAccount}
                        >
                            <div className="w-16 h-16 rounded-full bg-primary-900/10 dark:bg-primary-900/30 flex items-center justify-center mb-4">
                                <Plus className="w-8 h-8 text-primary-900 dark:text-primary-400" />
                            </div>
                            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Add New Account</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                                Create a new account to manage your finances
                            </p>
                        </div> */}
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isCreateAccountOpen}
                onClose={() => setIsCreateAccountOpen(false)}
                title="Open New Account"
            >
                <form onSubmit={(e) => { e.preventDefault(); console.log("Form submitted"); setIsCreateAccountOpen(false); }}>
                    <div className="space-y-4">
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Fill in the details to open a new account.
                        </p>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Account Type</label>
                            <select className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all">
                                <option value="savings">Savings Account</option>
                                <option value="fixed">Fixed Deposit</option>
                                <option value="loan">Loan Account</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Initial Deposit (ETB)</label>
                            <input
                                type="number"
                                placeholder="e.g. 1000"
                                className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>

                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300 flex items-start gap-2">
                            <Activity className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <p>Your request will be reviewed by an admin. You will be notified once approved.</p>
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

const InfoRow = ({ label, value }: { label: string; value: string | number }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
        <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
        <span className="font-medium text-gray-900 dark:text-gray-100 text-sm text-right">
            {value || 'Not specified'}
        </span>
    </div>
);


interface TabItem {
    id: string;
    label: string;
    icon: React.ElementType;
}

const TABS: TabItem[] = [
    { id: 'overview', label: 'Overview', icon: PieChart },
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'accounts', label: 'Accounts', icon: CreditCard },
    { id: 'loans', label: 'Loans', icon: Banknote },
    { id: 'family', label: 'Family', icon: Users },
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'emergency', label: 'Emergency', icon: Heart },
    { id: 'heirs', label: 'Heirs', icon: FileText },
];

export const DashboardPage = () => {
    return (
        <Suspense fallback={<div className="p-8"><Skeleton className="h-96 w-full" /></div>}>
            <ViewMemberProfileContent />
        </Suspense>
    );
};

const LoansTab = ({ memberData, selectedAccountId }: any) => {
    // Mock loans associated with accounts
    const allLoans = [
        { id: 'l1', accountId: memberData.accounts[0]?.id, type: 'Personal Loan', amount: 50000, status: 'Active', nextPayment: '2026-02-15' },
        { id: 'l2', accountId: memberData.accounts[0]?.id, type: 'Home Loan', amount: 1200000, status: 'Pending', nextPayment: 'N/A' },
        { id: 'l3', accountId: memberData.accounts[1]?.id, type: 'Business Loan', amount: 300000, status: 'Active', nextPayment: '2026-02-10' },
    ];

    const accountLoans = selectedAccountId
        ? allLoans.filter(loan => loan.accountId === selectedAccountId)
        : [];

    const selectedAccount = memberData.accounts.find((a: any) => a.id === selectedAccountId);

    return (
        <Card className="animate-fade-in shadow-sm border-gray-100 dark:border-gray-700">
            <CardHeader className="border-b border-gray-50 dark:border-gray-800 pb-4">
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                    <Banknote className="w-5 h-5 text-[#7EC34F]" />
                    Loans for {selectedAccount ? selectedAccount.number : 'Select an Account'}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                {!selectedAccountId ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100 dark:border-gray-700 text-gray-400">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Account Selected</h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">Please click on an account card above to view the associated loans for that specific account.</p>
                    </div>
                ) : accountLoans.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100 dark:border-gray-700 text-gray-400">
                            <FileText className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Loans Found</h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">We couldn't find any loans associated with account {selectedAccount.number}.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {accountLoans.map((loan) => (
                            <div key={loan.id} className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/20 shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary-900/10 dark:bg-primary-900/30 rounded-lg">
                                            <Banknote className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">{loan.type}</h4>
                                            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">{loan.id}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${loan.status === 'Active'
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                        }`}>
                                        {loan.status}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Loan Amount</p>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                ETB {loan.amount.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-gray-50 dark:border-gray-700 flex justify-between items-center text-xs">
                                        <span className="text-gray-500 italic">Next repayment due</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">{loan.nextPayment}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

const OverviewTab = ({ memberData }: any) => {
    const totalBalance = memberData.accounts?.reduce((acc: number, curr: any) => acc + curr.balance, 0) || 0;
    const activeAccounts = memberData.accounts?.filter((a: any) => a.status === 'ACTIVE' || a.status === 'approved').length || 0;

    return (
        <Card className="shadow-sm border-gray-100 dark:border-gray-700">
            <CardHeader className="border-b border-gray-50 dark:border-gray-800 pb-4">
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                    <PieChart className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                    Financial Overview
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-green-50/50 dark:bg-green-900/10 rounded-xl p-4 border border-green-100 dark:border-green-900/30">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                <Wallet className="w-5 h-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Balance</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">ETB {totalBalance.toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Across all accounts</p>
                    </div>

                    <div className="bg-purple-50/50 dark:bg-purple-900/10 rounded-xl p-4 border border-purple-100 dark:border-purple-900/30">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Accounts</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{memberData.accounts?.length || 0}</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{activeAccounts} active</p>
                    </div>

                    <div className="bg-amber-50/50 dark:bg-amber-900/10 rounded-xl p-4 border border-amber-100 dark:border-amber-900/30">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                                <Banknote className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Monthly Income</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">ETB {memberData.monthly_income?.toLocaleString()}</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Gross monthly</p>
                    </div>
                </div>

                <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Account Summary
                    </h4>
                    <div className="space-y-3">
                        {memberData.accounts?.map((account: any) => (
                            <div key={account.id} className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary-900/10 dark:bg-primary-900/30 flex items-center justify-center">
                                        <Wallet className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">{account.account_type?.name || 'Account'}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{account.number}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">ETB {account.balance.toLocaleString()}</p>
                                    <Badge variant={account.status === 'approved' || account.status === 'ACTIVE' ? 'success' : 'secondary'} className="text-[10px] h-5">
                                        {account.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

const ViewMemberProfileContent = () => {
    const { user, logout } = useAuthStore();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'overview';
    const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);

    const handleAccountSelect = (accountId: string) => {
        setSelectedAccountId(accountId);
        setSearchParams({ tab: 'loans' }); // Automatically switch to loans tab
    };

    if (!user) {
        return (
            <div className="p-8 text-center bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Loading profile...</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 mb-4">Please wait while we fetch your data.</p>
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <button onClick={() => logout()} className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 hover:underline">
                    Logout and retry
                </button>
            </div>
        );
    }

    const handleTabChange = (tabId: string) => {
        setSearchParams({ tab: tabId });
    };

    const memberData = user;

    return (
        <main className="poppins min-h-screen bg-transparent animate-fade-in">
            <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 text-white relative overflow-hidden rounded-3xl mb-8 shadow-xl animate-slide-up">

                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/80 shadow-2xl overflow-hidden bg-gray-200">
                                <ProfileImage
                                    src={memberData.photo}
                                    alt="profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4 justify-center md:justify-start">
                                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                                    {memberData.first_name} {memberData.last_name}
                                </h1>
                                <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm border-white/30 text-white items-center gap-1 w-fit mx-auto md:mx-0">
                                    <User className="w-3 h-3" />
                                    {memberData.status?.charAt(0).toUpperCase() + memberData.status?.slice(1) || 'Member'}
                                </Badge>
                            </div>

                            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto md:mx-0">
                                Member #{memberData.membership_number} | {memberData.age} years old | {memberData.marriage_status}
                            </p>

                            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-white border border-white/10">
                                    <Phone className="w-4 h-4" />
                                    <span>{memberData.phone_number}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-white border border-white/10">
                                    <Mail className="w-4 h-4" />
                                    <span>{memberData.email}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm text-white border border-white/10">
                                    <Calendar className="w-4 h-4" />
                                    <span>Joined: {new Date(memberData.created_at).getFullYear()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-2">
                <HorizontalAccountCards
                    onAccountSelect={handleAccountSelect}
                    selectedAccountId={selectedAccountId}
                />

                <div className="mb-6 overflow-x-auto pb-2">
                    <div className="flex space-x-2">
                        {TABS.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => handleTabChange(tab.id)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all whitespace-nowrap text-sm font-medium ${isActive
                                        ? 'bg-primary-900 text-white shadow-md dark:bg-primary-600'
                                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="w-full">
                    <div className="lg:col-span-2 w-full animate-fade-in-up">
                        {activeTab === 'overview' && <OverviewTab memberData={memberData} />}
                        {activeTab === 'personal' && <PersonalInfoTab memberData={memberData} />}
                        {activeTab === 'accounts' && <AccountsTab memberData={memberData} />}
                        {activeTab === 'loans' && <LoansTab memberData={memberData} selectedAccountId={selectedAccountId} />}
                        {activeTab === 'family' && <FamilyTab memberData={memberData} />}
                        {activeTab === 'address' && <AddressTab memberData={memberData} />}
                        {activeTab === 'emergency' && <EmergencyTab memberData={memberData} />}
                        {activeTab === 'heirs' && <HeirsTab memberData={memberData} />}
                    </div>
                </div>
            </div>
        </main>
    );
};

const PersonalInfoTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                Detailed Personal Information
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">Basic Information</h4>
                    <div className="space-y-1">
                        <InfoRow label="Full Name" value={`${memberData.first_name} ${memberData.middle_name} ${memberData.last_name}`} />
                        <InfoRow label="Email" value={memberData.email} />
                        <InfoRow label="Phone" value={memberData.phone_number} />
                        <InfoRow label="Gender" value={memberData.gender} />
                        <InfoRow label="Age" value={`${memberData.age} years`} />
                        <InfoRow label="Marital Status" value={memberData.marriage_status} />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-medium text-black text-sm uppercase tracking-wider border-b pb-2">Membership Details</h4>
                    <div className="space-y-1">
                        <InfoRow label="Membership Number" value={memberData.membership_number} />
                        <InfoRow label="Branch" value={memberData.branch?.name} />
                        <InfoRow label="Registration Fee" value={`ETB ${memberData.registration_fee}`} />
                        <InfoRow label="Monthly Income" value={`ETB ${memberData.monthly_income?.toLocaleString()}`} />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);

const AccountsTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-black">
                <CreditCard className="w-5 h-5 text-primary-900" />
                Accounts Overview
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-6">
                {memberData.accounts?.map((account: any) => (
                    <div
                        key={account.id}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                    Account
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">{account.number}</p>
                            </div>
                            <Badge
                                className={`px-4 py-2 text-sm font-medium ${account.status === 'approved' || account.status === 'ACTIVE'
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                    }`}
                            >
                                {account.status}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Available Balance</p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    ETB {account.balance.toLocaleString()}
                                </p>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Initial Balance</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2">
                                    ETB {account.initial_balance?.toLocaleString()}
                                </p>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Created At</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2">
                                    {new Date(account.created_at).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);


const FamilyTab = ({ memberData }: any) => (
    <Card>
        <CardHeader><CardTitle className="text-black">Family Information</CardTitle></CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoRow label="Spouse Name" value={memberData.spouse_name} />
                <InfoRow label="Marriage Status" value={memberData.marriage_status} />
                <InfoRow label="Boys Count" value={memberData.number_of_children_boys} />
                <InfoRow label="Girls Count" value={memberData.number_of_children_girls} />
                <InfoRow label="Total Children" value={(memberData.number_of_children_boys || 0) + (memberData.number_of_children_girls || 0)} />
            </div>
        </CardContent>
    </Card>
);

const AddressTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <MapPin className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                Address Details
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">Current Address</h4>
                    <div className="space-y-1">
                        <InfoRow label="Region" value={memberData.current_region} />
                        <InfoRow label="Subcity" value={memberData.current_subcity} />
                        <InfoRow label="District" value={memberData.current_district} />
                        <InfoRow label="Zone" value={memberData.current_zone} />
                        <InfoRow label="Neighborhood" value={memberData.current_neighborhood} />
                        <InfoRow label="House Number" value={memberData.current_house_number} />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">Birth Place</h4>
                    <div className="space-y-1">
                        <InfoRow label="Region" value={memberData.birth_region} />
                        <InfoRow label="Subcity" value={memberData.birth_subcity} />
                        <InfoRow label="District" value={memberData.birth_district} />
                        <InfoRow label="Zone" value={memberData.birth_zone} />
                        <InfoRow label="Neighborhood" value={memberData.birth_neighborhood} />
                        <InfoRow label="House Number" value={memberData.birth_house_number} />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);

const EmergencyTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <Heart className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                Emergency Contacts
            </CardTitle>
        </CardHeader>
        <CardContent>
            {memberData.emergency_contacts ? (
                <div className="space-y-4">
                    {/* Map emergency contacts if structure is known, else show placeholder with data check */}
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                        Emergency contact data provided: {JSON.stringify(memberData.emergency_contacts)}
                    </div>
                </div>
            ) : (
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 italic">
                    No emergency contacts registered.
                </div>
            )}
        </CardContent>
    </Card>
);

const HeirsTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                <FileText className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                Heirs Information
            </CardTitle>
        </CardHeader>
        <CardContent>
            {memberData.heirs ? (
                <div className="space-y-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                        Heir data provided: {JSON.stringify(memberData.heirs)}
                    </div>
                </div>
            ) : (
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 italic">
                    No heirs registered.
                </div>
            )}
        </CardContent>
    </Card>
);

