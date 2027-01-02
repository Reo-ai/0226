"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "../profile";
import { setStarterDone } from "../starter";

export async function toggleStarterStep(fd: FormData) {
  await requireProfile();
  await setStarterDone(String(fd.get("id") ?? ""), fd.get("on") === "1");
  revalidatePath("/start");
  revalidatePath("/");
}
