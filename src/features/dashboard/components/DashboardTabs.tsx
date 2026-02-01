import React from "react";
import {
    Activity,
    Banknote,
    CreditCard,
    FileText,
    Heart,
    MapPin,
    PieChart,
    User,
    Users,
    Wallet,
} from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "../../../components/ui/Card";

export const ProfileImage = ({ src, alt, className }: any) => (
    <img src={src} alt={alt} className={className} />
);

export const InfoRow = ({
    label,
    value,
}: {
    label: string;
    value: string | number;
}) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
        <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
        <span className="font-medium text-gray-900 dark:text-gray-100 text-sm text-right">
            {value || "Not specified"}
        </span>
    </div>
);

export const LoansTab = ({ memberData, selectedAccountId }: any) => {
    // Mock loans associated with accounts
    const allLoans = [
        {
            id: "l1",
            accountId: memberData.accounts[0]?.id,
            type: "Personal Loan",
            amount: 50000,
            status: "Active",
            nextPayment: "2026-02-15",
        },
        {
            id: "l2",
            accountId: memberData.accounts[0]?.id,
            type: "Home Loan",
            amount: 1200000,
            status: "Pending",
            nextPayment: "N/A",
        },
        {
            id: "l3",
            accountId: memberData.accounts[1]?.id,
            type: "Business Loan",
            amount: 300000,
            status: "Active",
            nextPayment: "2026-02-10",
        },
    ];

    const accountLoans = selectedAccountId
        ? allLoans.filter((loan) => loan.accountId === selectedAccountId)
        : [];

    const selectedAccount = memberData.accounts.find(
        (a: any) => a.id === selectedAccountId,
    );

    return (
        <Card className="animate-fade-in shadow-sm border-gray-100 dark:border-gray-700">
            <CardHeader className="border-b border-gray-50 dark:border-gray-800 pb-4">
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                    <Banknote className="w-5 h-5 text-[#7EC34F]" />
                    Loans for{" "}
                    {selectedAccount ? selectedAccount.number : "Select an Account"}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                {!selectedAccountId ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100 dark:border-gray-700 text-gray-400">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            No Account Selected
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                            Please click on an account card above to view the associated loans
                            for that specific account.
                        </p>
                    </div>
                ) : accountLoans.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100 dark:border-gray-700 text-gray-400">
                            <FileText className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            No Loans Found
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                            We couldn't find any loans associated with account{" "}
                            {selectedAccount.number}.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {accountLoans.map((loan) => (
                            <div
                                key={loan.id}
                                className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/20 shadow-sm hover:shadow-md transition-all duration-300"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary-900/10 dark:bg-primary-900/30 rounded-lg">
                                            <Banknote className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 dark:text-white">
                                                {loan.type}
                                            </h4>
                                            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">
                                                {loan.id}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${loan.status === "Active"
                                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                            }`}
                                    >
                                        {loan.status}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                                                Loan Amount
                                            </p>
                                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                ETB {loan.amount.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-gray-50 dark:border-gray-700 flex justify-between items-center text-xs">
                                        <span className="text-gray-500 italic">
                                            Next repayment due
                                        </span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            {loan.nextPayment}
                                        </span>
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

export const OverviewTab = ({ memberData }: any) => {
    const totalBalance =
        memberData.accounts?.reduce(
            (acc: number, curr: any) => acc + curr.balance,
            0,
        ) || 0;
    const activeAccounts =
        memberData.accounts?.filter(
            (a: any) => a.status === "ACTIVE" || a.status === "approved",
        ).length || 0;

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
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                    Total Balance
                                </p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    ETB {totalBalance.toLocaleString()}
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                            Across all accounts
                        </p>
                    </div>

                    <div className="bg-purple-50/50 dark:bg-purple-900/10 rounded-xl p-4 border border-purple-100 dark:border-purple-900/30">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                    Accounts
                                </p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {memberData.accounts?.length || 0}
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activeAccounts} active
                        </p>
                    </div>

                    <div className="bg-amber-50/50 dark:bg-amber-900/10 rounded-xl p-4 border border-amber-100 dark:border-amber-900/30">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                                <Banknote className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                    Monthly Income
                                </p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    ETB {memberData.monthly_income?.toLocaleString()}
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            Gross monthly
                        </p>
                    </div>
                </div>

                <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Account Summary
                    </h4>
                    <div className="space-y-3">
                        {memberData.accounts?.map((account: any) => (
                            <div
                                key={account.id}
                                className="flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary-900/10 dark:bg-primary-900/30 flex items-center justify-center">
                                        <Wallet className="w-5 h-5 text-primary-900 dark:text-primary-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                            {account.account_type?.name || "Account"}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {account.number}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                                        ETB {account.balance.toLocaleString()}
                                    </p>
                                    <Badge
                                        variant={
                                            account.status === "approved" ||
                                                account.status === "ACTIVE"
                                                ? "success"
                                                : "secondary"
                                        }
                                        className="text-[10px] h-5"
                                    >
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

export const PersonalInfoTab = ({ memberData }: any) => (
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
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">
                        Basic Information
                    </h4>
                    <div className="space-y-1">
                        <InfoRow
                            label="Full Name"
                            value={`${memberData.first_name} ${memberData.middle_name} ${memberData.last_name}`}
                        />
                        <InfoRow label="Email" value={memberData.email} />
                        <InfoRow label="Phone" value={memberData.phone_number} />
                        <InfoRow label="Gender" value={memberData.gender} />
                        <InfoRow label="Age" value={`${memberData.age} years`} />
                        <InfoRow
                            label="Marital Status"
                            value={memberData.marriage_status}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-medium text-black text-sm uppercase tracking-wider border-b pb-2">
                        Membership Details
                    </h4>
                    <div className="space-y-1">
                        <InfoRow
                            label="Membership Number"
                            value={memberData.membership_number}
                        />
                        <InfoRow label="Branch" value={memberData.branch?.name} />
                        <InfoRow
                            label="Registration Fee"
                            value={`ETB ${memberData.registration_fee}`}
                        />
                        <InfoRow
                            label="Monthly Income"
                            value={`ETB ${memberData.monthly_income?.toLocaleString()}`}
                        />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);

export const AccountsTab = ({ memberData }: any) => (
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
                                <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
                                    {account.number}
                                </p>
                            </div>
                            <Badge
                                className={`px-4 py-2 text-sm font-medium ${account.status === "approved" || account.status === "ACTIVE"
                                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                                    }`}
                            >
                                {account.status}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Available Balance
                                </p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    ETB {account.balance.toLocaleString()}
                                </p>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Initial Balance
                                </p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2">
                                    ETB {account.initial_balance?.toLocaleString()}
                                </p>
                            </div>

                            <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Created At
                                </p>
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

export const FamilyTab = ({ memberData }: any) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-black">Family Information</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoRow label="Spouse Name" value={memberData.spouse_name} />
                <InfoRow label="Marriage Status" value={memberData.marriage_status} />
                <InfoRow
                    label="Boys Count"
                    value={memberData.number_of_children_boys}
                />
                <InfoRow
                    label="Girls Count"
                    value={memberData.number_of_children_girls}
                />
                <InfoRow
                    label="Total Children"
                    value={
                        (memberData.number_of_children_boys || 0) +
                        (memberData.number_of_children_girls || 0)
                    }
                />
            </div>
        </CardContent>
    </Card>
);

export const AddressTab = ({ memberData }: any) => (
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
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">
                        Current Address
                    </h4>
                    <div className="space-y-1">
                        <InfoRow label="Region" value={memberData.current_region} />
                        <InfoRow label="Subcity" value={memberData.current_subcity} />
                        <InfoRow label="District" value={memberData.current_district} />
                        <InfoRow label="Zone" value={memberData.current_zone} />
                        <InfoRow
                            label="Neighborhood"
                            value={memberData.current_neighborhood}
                        />
                        <InfoRow
                            label="House Number"
                            value={memberData.current_house_number}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-2">
                        Birth Place
                    </h4>
                    <div className="space-y-1">
                        <InfoRow label="Region" value={memberData.birth_region} />
                        <InfoRow label="Subcity" value={memberData.birth_subcity} />
                        <InfoRow label="District" value={memberData.birth_district} />
                        <InfoRow label="Zone" value={memberData.birth_zone} />
                        <InfoRow
                            label="Neighborhood"
                            value={memberData.birth_neighborhood}
                        />
                        <InfoRow
                            label="House Number"
                            value={memberData.birth_house_number}
                        />
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);

export const EmergencyTab = ({ memberData }: any) => (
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
                        Emergency contact data provided:{" "}
                        {JSON.stringify(memberData.emergency_contacts)}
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

export const HeirsTab = ({ memberData }: any) => (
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
