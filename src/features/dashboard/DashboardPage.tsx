import {
    Banknote,
    Calendar,
    CreditCard,
    FileText,
    Heart,
    Mail,
    MapPin,
    Phone,
    PieChart,
    User,
    Users,
} from "lucide-react";
import React, { Suspense, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Badge } from "../../components/ui/Badge";
import { Skeleton } from "../../components/ui/Skeleton";
import { useAuthStore } from "../../store/authStore";
import {
    AccountsTab,
    AddressTab,
    EmergencyTab,
    FamilyTab,
    HeirsTab,
    LoansTab,
    OverviewTab,
    PersonalInfoTab,
    ProfileImage,
} from "./components/DashboardTabs";
import { HorizontalAccountCards } from "./components/HorizontalAccountCards";

interface TabItem {
    id: string;
    label: string;
    icon: React.ElementType;
}

const TABS: TabItem[] = [
    { id: "overview", label: "Overview", icon: PieChart },
    { id: "personal", label: "Personal Info", icon: User },
    { id: "accounts", label: "Accounts", icon: CreditCard },
    { id: "loans", label: "Loans", icon: Banknote },
    { id: "family", label: "Family", icon: Users },
    { id: "address", label: "Address", icon: MapPin },
    { id: "emergency", label: "Emergency", icon: Heart },
    { id: "heirs", label: "Heirs", icon: FileText },
];

export const DashboardPage = () => {
    return (
        <Suspense
            fallback={
                <div className="p-8">
                    <Skeleton className="h-96 w-full" />
                </div>
            }
        >
            <ViewMemberProfileContent />
        </Suspense>
    );
};

const ViewMemberProfileContent = () => {
    const { user, logout } = useAuthStore();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "overview";
    const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
        null,
    );

    const handleAccountSelect = (accountId: string) => {
        setSelectedAccountId(accountId);
        setSearchParams({ tab: "loans" }); // Automatically switch to loans tab
    };

    if (!user) {
        return (
            <div className="p-8 text-center bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Loading profile...
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 mb-4">
                    Please wait while we fetch your data.
                </p>
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                <button
                    onClick={() => logout()}
                    className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 hover:underline"
                >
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
                                <Badge
                                    variant="secondary"
                                    className="bg-white/20 backdrop-blur-sm border-white/30 text-white items-center gap-1 w-fit mx-auto md:mx-0"
                                >
                                    <User className="w-3 h-3" />
                                    {memberData.status?.charAt(0).toUpperCase() +
                                        memberData.status?.slice(1) || "Member"}
                                </Badge>
                            </div>

                            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto md:mx-0">
                                Member #{memberData.membership_number} | {memberData.age} years
                                old | {memberData.marriage_status}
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
                                    <span>
                                        Joined: {new Date(memberData.created_at).getFullYear()}
                                    </span>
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
                                            ? "bg-primary-900 text-white shadow-md dark:bg-primary-600"
                                            : "bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600"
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
                        {activeTab === "overview" && (
                            <OverviewTab memberData={memberData} />
                        )}
                        {activeTab === "personal" && (
                            <PersonalInfoTab memberData={memberData} />
                        )}
                        {activeTab === "accounts" && (
                            <AccountsTab memberData={memberData} />
                        )}
                        {activeTab === "loans" && (
                            <LoansTab
                                memberData={memberData}
                                selectedAccountId={selectedAccountId}
                            />
                        )}
                        {activeTab === "family" && <FamilyTab memberData={memberData} />}
                        {activeTab === "address" && <AddressTab memberData={memberData} />}
                        {activeTab === "emergency" && (
                            <EmergencyTab memberData={memberData} />
                        )}
                        {activeTab === "heirs" && <HeirsTab memberData={memberData} />}
                    </div>
                </div>
            </div>
        </main>
    );
};
