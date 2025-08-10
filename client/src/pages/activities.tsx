import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ActivityModal } from "@/components/modals/activity-modal";
import { Plus, Phone, Mail, Calendar, FileText } from "lucide-react";
import type { Interaction } from "@shared/schema";

export default function ActivitiesPage() {
  const [showModal, setShowModal] = useState(false);

  const { data: interactions, isLoading } = useQuery({
    queryKey: ["/api/interactions"],
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "call":
        return <Phone className="text-blue-600" />;
      case "email":
        return <Mail className="text-green-600" />;
      case "meeting":
        return <Calendar className="text-purple-600" />;
      default:
        return <FileText className="text-gray-600" />;
    }
  };

  const getActivityStats = () => {
    if (!interactions) return { calls: 0, emails: 0, meetings: 0, tasks: 0 };

    return interactions.reduce(
      (acc, interaction) => {
        switch (interaction.type) {
          case "call":
            acc.calls++;
            break;
          case "email":
            acc.emails++;
            break;
          case "meeting":
            acc.meetings++;
            break;
          default:
            acc.tasks++;
        }
        return acc;
      },
      { calls: 0, emails: 0, meetings: 0, tasks: 0 }
    );
  };

  const stats = getActivityStats();

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Activities & Interactions</h2>
          <Button onClick={() => setShowModal(true)} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Log Activity</span>
          </Button>
        </div>
      </div>

      {/* Activity Types */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Phone className="text-blue-600 text-xl" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{stats.calls}</div>
            <div className="text-sm text-gray-600">Phone Calls</div>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Mail className="text-green-600 text-xl" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{stats.emails}</div>
            <div className="text-sm text-gray-600">Emails Sent</div>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Calendar className="text-purple-600 text-xl" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{stats.meetings}</div>
            <div className="text-sm text-gray-600">Meetings</div>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardContent className="p-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="text-yellow-600 text-xl" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{stats.tasks}</div>
            <div className="text-sm text-gray-600">Tasks</div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-500">Loading activities...</p>
            </div>
          ) : !interactions || interactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No activities found.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {interactions.map((interaction) => (
                <div key={interaction.id} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    {getActivityIcon(interaction.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">
                        {interaction.type.charAt(0).toUpperCase() + interaction.type.slice(1)} Activity
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(interaction.createdAt!).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {interaction.description}
                    </p>
                    <div className="flex items-center mt-2">
                      <span className="text-xs text-gray-500">
                        {interaction.customerId ? "Customer" : "Lead"} Activity
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ActivityModal open={showModal} onOpenChange={setShowModal} />
    </div>
  );
}
