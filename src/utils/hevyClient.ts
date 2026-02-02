// Import the Kubb-based client

import { TEST_MODE_API_KEY } from "./config.js";
import { createClient as createKubbClient } from "./hevyClientKubb.js";

export function createClient(apiKey: string, baseUrl: string) {
	// Test mode: return mock client when using test API key
	if (apiKey === TEST_MODE_API_KEY) {
		return createMockClient();
	}
	return createKubbClient(apiKey, baseUrl);
}

// Mock client for testing
function createMockClient() {
	const mockWorkout = {
		id: "test-workout-1",
		title: "Test Workout",
		description: "Test workout for local testing",
		start_time: "2026-02-02T10:00:00Z",
		end_time: "2026-02-02T11:00:00Z",
		duration_seconds: 3600,
		is_private: false,
		exercises: [],
	};

	const mockRoutine = {
		id: "test-routine-1",
		title: "Test Routine",
		description: "Test routine for local testing",
		exercises: [],
	};

	const mockTemplate = {
		id: "test-template-1",
		title: "Test Exercise Template",
		description: "Test template for local testing",
	};

	return {
		getWorkouts: async () => ({ workouts: [mockWorkout] }),
		getWorkout: async () => mockWorkout,
		createWorkout: async (data) => ({ ...mockWorkout, ...data.workout }),
		updateWorkout: async () => mockWorkout,
		getWorkoutCount: async () => ({ workoutCount: 1 }),
		getWorkoutEvents: async () => ({ events: [] }),
		getRoutines: async () => ({ routines: [mockRoutine] }),
		getRoutineById: async () => ({ routine: mockRoutine }),
		createRoutine: async (data) => ({ ...mockRoutine, ...data.routine }),
		updateRoutine: async () => ({ routine: mockRoutine }),
		getExerciseTemplates: async () => ({ exercise_templates: [mockTemplate] }),
		getExerciseTemplate: async () => ({ exercise_template: mockTemplate }),
		getExerciseHistory: async () => ({ exercise_history: [] }),
		createExerciseTemplate: async (data) => ({
			...mockTemplate,
			...data.exercise_template,
		}),
		getRoutineFolders: async () => ({ routine_folders: [] }),
		createRoutineFolder: async () => ({ routine_folder: {} }),
		getRoutineFolder: async () => ({ routine_folder: {} }),
		getWebhookSubscription: async () => ({}),
		createWebhookSubscription: async () => ({}),
		deleteWebhookSubscription: async () => ({}),
	};
}

// Export the HevyClient type for use in other modules
export type HevyClient = ReturnType<typeof createClient>;
