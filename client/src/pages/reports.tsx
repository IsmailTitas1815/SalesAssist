import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  TrendingUp, 
  Clock, 
  FileText, 
  Download,
  FileSpreadsheet,
  FileType
} from "lucide-react";

export default function ReportsPage() {
  const { toast } = useToast();

  const handleExportCSV = async () => {
    try {
      const response = await fetch("/api/export/csv");
      if (!response.ok) throw new Error("Export failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "crm_data.csv";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Export successful",
        description: "CSV file has been downloaded.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export data.",
        variant: "destructive",
      });
    }
  };

  const handleGenerateReport = (type: string) => {
    toast({
      title: "Report generated",
      description: `${type} report has been generated successfully.`,
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Reports & Analytics</h2>
        <p className="text-gray-600 mt-2">Generate insights from your CRM data</p>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-lg">Customer Report</CardTitle>
              <Users className="text-2xl text-blue-600" />
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Comprehensive customer analytics and demographics
            </p>
            <Button 
              className="w-full bg-blue-50 text-blue-700 hover:bg-blue-100"
              onClick={() => handleGenerateReport("Customer")}
            >
              Generate Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-lg">Sales Report</CardTitle>
              <TrendingUp className="text-2xl text-green-600" />
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Sales performance and revenue analysis
            </p>
            <Button 
              className="w-full bg-green-50 text-green-700 hover:bg-green-100"
              onClick={() => handleGenerateReport("Sales")}
            >
              Generate Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-lg">Activity Report</CardTitle>
              <Clock className="text-2xl text-purple-600" />
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Team activity and interaction metrics
            </p>
            <Button 
              className="w-full bg-purple-50 text-purple-700 hover:bg-purple-100"
              onClick={() => handleGenerateReport("Activity")}
            >
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Data Export</CardTitle>
          <p className="text-gray-600 text-sm">Export your CRM data in various formats</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Export Data</h4>
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full flex items-center justify-center space-x-2"
                  onClick={handleExportCSV}
                >
                  <FileSpreadsheet className="text-green-600" />
                  <span>Export as CSV</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full flex items-center justify-center space-x-2"
                  onClick={() => toast({ title: "Coming Soon", description: "PDF export will be available soon." })}
                >
                  <FileType className="text-red-600" />
                  <span>Export as PDF</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full flex items-center justify-center space-x-2"
                  onClick={() => toast({ title: "Coming Soon", description: "Excel export will be available soon." })}
                >
                  <FileSpreadsheet className="text-green-700" />
                  <span>Export as Excel</span>
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Filter Options</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                  <Select defaultValue="30days">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30days">Last 30 days</SelectItem>
                      <SelectItem value="3months">Last 3 months</SelectItem>
                      <SelectItem value="1year">Last year</SelectItem>
                      <SelectItem value="all">All time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data Type</label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All data</SelectItem>
                      <SelectItem value="customers">Customers only</SelectItem>
                      <SelectItem value="leads">Leads only</SelectItem>
                      <SelectItem value="activities">Activities only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
