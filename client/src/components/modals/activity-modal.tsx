import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertInteractionSchema } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Customer, Lead } from "@shared/schema";
import { z } from "zod";

const activityFormSchema = insertInteractionSchema.extend({
  type: z.enum(["call", "email", "meeting", "task", "note"], {
    required_error: "Please select an activity type",
  }),
  description: z.string().min(1, "Description is required"),
  customerId: z.string().optional(),
  leadId: z.string().optional(),
}).refine((data) => data.customerId || data.leadId, {
  message: "Please select either a customer or a lead",
  path: ["customerId"],
});

interface ActivityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customerId?: string;
  leadId?: string;
}

export function ActivityModal({ open, onOpenChange, customerId, leadId }: ActivityModalProps) {
  const { toast } = useToast();
  const [selectedType, setSelectedType] = useState<"customer" | "lead">("customer");

  const { data: customers } = useQuery({
    queryKey: ["/api/customers"],
  });

  const { data: leads } = useQuery({
    queryKey: ["/api/leads"],
  });

  const form = useForm<z.infer<typeof activityFormSchema>>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: {
      type: "call",
      description: "",
      customerId: customerId || "",
      leadId: leadId || "",
    },
  });

  useEffect(() => {
    if (customerId) {
      setSelectedType("customer");
      form.setValue("customerId", customerId);
      form.setValue("leadId", "");
    } else if (leadId) {
      setSelectedType("lead");
      form.setValue("leadId", leadId);
      form.setValue("customerId", "");
    } else {
      form.reset({
        type: "call",
        description: "",
        customerId: "",
        leadId: "",
      });
    }
  }, [customerId, leadId, form]);

  const createActivityMutation = useMutation({
    mutationFn: async (data: z.infer<typeof activityFormSchema>) => {
      const cleanData = {
        type: data.type,
        description: data.description,
        customerId: data.customerId || undefined,
        leadId: data.leadId || undefined,
      };
      
      await apiRequest("POST", "/api/interactions", cleanData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/interactions"] });
      toast({
        title: "Activity logged",
        description: "Activity has been logged successfully.",
      });
      onOpenChange(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log activity.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof activityFormSchema>) => {
    createActivityMutation.mutate(data);
  };

  const handleTypeChange = (type: "customer" | "lead") => {
    setSelectedType(type);
    if (type === "customer") {
      form.setValue("leadId", "");
    } else {
      form.setValue("customerId", "");
    }
  };

  const activityTypes = [
    { value: "call", label: "Phone Call", icon: "📞" },
    { value: "email", label: "Email", icon: "📧" },
    { value: "meeting", label: "Meeting", icon: "📅" },
    { value: "task", label: "Task", icon: "✅" },
    { value: "note", label: "Note", icon: "📝" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Log New Activity</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Activity Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select activity type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {activityTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <span className="flex items-center space-x-2">
                            <span>{type.icon}</span>
                            <span>{type.label}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {!customerId && !leadId && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Button
                    type="button"
                    variant={selectedType === "customer" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleTypeChange("customer")}
                  >
                    Customer
                  </Button>
                  <Button
                    type="button"
                    variant={selectedType === "lead" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleTypeChange("lead")}
                  >
                    Lead
                  </Button>
                </div>

                {selectedType === "customer" ? (
                  <FormField
                    control={form.control}
                    name="customerId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Customer *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a customer" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {customers?.map((customer: Customer) => (
                              <SelectItem key={customer.id} value={customer.id}>
                                {customer.name} {customer.company && `- ${customer.company}`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : (
                  <FormField
                    control={form.control}
                    name="leadId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lead *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a lead" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {leads?.map((lead: Lead) => (
                              <SelectItem key={lead.id} value={lead.id}>
                                {lead.company} - {lead.contactName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            )}

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the activity, key points discussed, next steps, etc..." 
                      rows={4} 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={createActivityMutation.isPending}>
                {createActivityMutation.isPending ? "Logging..." : "Log Activity"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
