import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LeadModal } from "@/components/modals/lead-modal";
import { Plus, Eye, Edit } from "lucide-react";
import type { Lead } from "@shared/schema";

export default function LeadsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const { data: leads, isLoading } = useQuery({
    queryKey: ["/api/leads"],
  });

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingLead(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800";
      case "qualified":
        return "bg-yellow-100 text-yellow-800";
      case "proposal":
        return "bg-orange-100 text-orange-800";
      case "closed_won":
        return "bg-green-100 text-green-800";
      case "closed_lost":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const groupedLeads = leads?.reduce((acc: Record<string, Lead[]>, lead) => {
    if (!acc[lead.status]) {
      acc[lead.status] = [];
    }
    acc[lead.status].push(lead);
    return acc;
  }, {}) || {};

  const statusLabels = {
    new: "New Leads",
    qualified: "Qualified",
    proposal: "Proposal",
    closed_won: "Closed Won",
  };

  const statusCounts = {
    new: groupedLeads.new?.length || 0,
    qualified: groupedLeads.qualified?.length || 0,
    proposal: groupedLeads.proposal?.length || 0,
    closed_won: groupedLeads.closed_won?.length || 0,
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Lead Management</h2>
          <Button onClick={() => setShowModal(true)} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Lead</span>
          </Button>
        </div>
      </div>

      {/* Lead Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {Object.entries(statusLabels).map(([status, label]) => (
          <Card key={status}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">{label}</CardTitle>
                <Badge variant="secondary">{statusCounts[status as keyof typeof statusCounts]}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {groupedLeads[status]?.slice(0, 3).map((lead) => (
                  <div
                    key={lead.id}
                    className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleEdit(lead)}
                  >
                    <div className="font-medium text-sm text-gray-800">
                      {lead.company}
                    </div>
                    <div className="text-xs text-gray-500">
                      {lead.value ? formatCurrency(lead.value) : "No value"} • {lead.priority} Priority
                    </div>
                  </div>
                )) || (
                  <p className="text-gray-500 text-sm text-center py-4">No leads</p>
                )}
                {groupedLeads[status]?.length > 3 && (
                  <p className="text-xs text-gray-500 text-center">
                    +{groupedLeads[status].length - 3} more
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lead Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-500">Loading leads...</p>
            </div>
          ) : !leads || leads.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500">No leads found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Value
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Close Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {lead.company}
                        </div>
                        <div className="text-sm text-gray-500">
                          {lead.description?.slice(0, 50) || "No description"}
                          {lead.description && lead.description.length > 50 && "..."}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{lead.contactName}</div>
                        <div className="text-sm text-gray-500">{lead.contactEmail || "No email"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {lead.value ? formatCurrency(lead.value) : "—"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className={getStatusColor(lead.status)}>
                          {lead.status.replace("_", " ")}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className={getPriorityColor(lead.priority)}>
                          {lead.priority}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {lead.expectedCloseDate
                          ? new Date(lead.expectedCloseDate).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(lead)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <LeadModal
        open={showModal}
        onOpenChange={handleModalClose}
        lead={editingLead}
      />
    </div>
  );
}
