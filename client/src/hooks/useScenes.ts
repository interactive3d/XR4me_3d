import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Scene, InsertScene } from "@shared/schema";
import { isUnauthorizedError, redirectToLogin } from "@/lib/auth-utils";
import { useToast } from "@/hooks/use-toast";

async function fetchScenes(): Promise<Scene[]> {
  const response = await fetch("/api/scenes", { credentials: "include" });
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function fetchScene(id: string): Promise<Scene> {
  const response = await fetch(`/api/scenes/${id}`, { credentials: "include" });
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function createScene(data: InsertScene): Promise<Scene> {
  const response = await fetch("/api/scenes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function updateScene(id: string, data: Partial<InsertScene>): Promise<Scene> {
  const response = await fetch(`/api/scenes/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  return response.json();
}

async function deleteScene(id: string): Promise<void> {
  const response = await fetch(`/api/scenes/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
}

export function useScenes() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: scenes, isLoading } = useQuery<Scene[]>({
    queryKey: ["/api/scenes"],
    queryFn: fetchScenes,
    retry: false,
  });

  const createMutation = useMutation({
    mutationFn: createScene,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scenes"] });
      toast({ title: "Scene saved", description: "Your scene has been saved to the cloud." });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        redirectToLogin(toast);
        return;
      }
      toast({ 
        title: "Failed to save scene", 
        description: error.message,
        variant: "destructive" as const
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertScene> }) =>
      updateScene(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scenes"] });
      toast({ title: "Scene updated", description: "Your changes have been saved." });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        redirectToLogin(toast);
        return;
      }
      toast({ 
        title: "Failed to update scene", 
        description: error.message,
        variant: "destructive" as const
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteScene,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/scenes"] });
      toast({ title: "Scene deleted", description: "Scene has been removed." });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        redirectToLogin(toast);
        return;
      }
      toast({ 
        title: "Failed to delete scene", 
        description: error.message,
        variant: "destructive" as const
      });
    },
  });

  return {
    scenes: scenes || [],
    isLoading,
    createScene: createMutation.mutate,
    updateScene: updateMutation.mutate,
    deleteScene: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
