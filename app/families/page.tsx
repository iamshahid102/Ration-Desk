"use client";

import { useState } from "react";
import { AREAS, maskCnic, type Family } from "@/lib/ration-desk";
import { useDesk } from "../use-desk";
import { Banner, Card, Field, Loading, PageHeader, StatusBadge } from "../ui";

const EMPTY_FORM = {
  name: "",
  cnic: "",
  phone: "",
  area: AREAS[0] as string,
  members: "",
  income: "",
};

type FormField = keyof typeof EMPTY_FORM;

const STATUS_TEXT: Record<string, string> = {
  eligible: "This family can get ration.",
  review: "A supervisor must check this family. No ration yet.",
  not_eligible: "This family cannot get ration.",
};

/** Which field a refusal belongs to. Only a screen helper; the rules stay in lib/ (U7). */
function fieldForError(text: string): FormField | null {
  if (text.startsWith("Please enter the name")) return "name";
  if (text.startsWith("CNIC must look")) return "cnic";
  if (text.startsWith("Phone must")) return "phone";
  if (text.startsWith("Area must")) return "area";
  if (text.startsWith("Family members")) return "members";
  if (text.startsWith("Monthly income")) return "income";
  return null; // for example "This CNIC is already registered." goes in the banner (U8-a)
}

export default function FamiliesPage() {
  const { desk, save, version } = useDesk();
  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldError, setFieldError] = useState<{ field: FormField; text: string } | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "bad"; text: string } | null>(null);

  function change(field: FormField, value: string) {
    setForm((old) => ({ ...old, [field]: value }));
    // The field message goes away when that field changes (U7-b).
    setFieldError((old) => (old && old.field === field ? null : old));
  }

  function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!desk) return;

    const result = desk.registerFamily({
      name: form.name,
      cnic: form.cnic,
      phone: form.phone,
      area: form.area,
      members: form.members.trim() === "" ? NaN : Number(form.members),
      income: form.income.trim() === "" ? NaN : Number(form.income),
    });

    if (result.ok) {
      setMessage({ kind: "ok", text: `Family saved. ${STATUS_TEXT[result.status] ?? ""}` });
      setFieldError(null);
      setForm(EMPTY_FORM);
      save();
    } else {
      const field = fieldForError(result.error);
      if (field) {
        setFieldError({ field, text: result.error });
        setMessage(null);
      } else {
        setFieldError(null);
        setMessage({ kind: "bad", text: result.error });
      }
    }
  }

  // The list comes from the saved data, with the CNIC masked (R9).
  const families = ((desk?.getData() as { families?: Family[] } | undefined)?.families ?? []) as Family[];
  void version; // the list is redrawn after every save()

  return (
    <>
      <PageHeader title="Families" intro="Register a family. The desk decides from the income per person." />

      <Card title="Register a family">
        <form onSubmit={register} noValidate>
          <div className="form-grid">
            <Field
              id="name"
              label="Name of the head of the family"
              hint="For example Rashid Ali"
              error={fieldError?.field === "name" ? fieldError.text : undefined}
              value={form.name}
              onChange={(value) => change("name", value)}
            />
            <Field
              id="cnic"
              label="CNIC"
              hint="Like 42101-1234567-1"
              error={fieldError?.field === "cnic" ? fieldError.text : undefined}
              value={form.cnic}
              onChange={(value) => change("cnic", value)}
            />
            <Field
              id="phone"
              label="Phone"
              hint="Like 03001234567"
              error={fieldError?.field === "phone" ? fieldError.text : undefined}
              value={form.phone}
              onChange={(value) => change("phone", value)}
            />
            <Field
              id="area"
              label="Area"
              error={fieldError?.field === "area" ? fieldError.text : undefined}
              value={form.area}
              onChange={(value) => change("area", value)}
              options={AREAS.map((area) => ({ value: area, label: area }))}
            />
            <div className="form-row">
              <Field
                id="members"
                label="Family members"
                hint="A whole number from 1 to 20"
                error={fieldError?.field === "members" ? fieldError.text : undefined}
                value={form.members}
                onChange={(value) => change("members", value)}
              />
              <Field
                id="income"
                label="Monthly income (rupees)"
                hint="The whole family, a whole number"
                error={fieldError?.field === "income" ? fieldError.text : undefined}
                value={form.income}
                onChange={(value) => change("income", value)}
              />
            </div>
            {message ? <Banner kind={message.kind} text={message.text} /> : null}
            <div>
              <button type="submit" className="btn-main">
                Register family
              </button>
            </div>
          </div>
        </form>
      </Card>

      <Card title="Registered families">
        {!desk ? (
          <Loading />
        ) : families.length === 0 ? (
          <p>No family registered yet. Register the first family in the form above.</p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>CNIC</th>
                  <th>Area</th>
                  <th className="num">Members</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {families.map((family) => (
                  <tr key={family.cnic}>
                    <td>{family.name}</td>
                    <td>{maskCnic(family.cnic)}</td>
                    <td>{family.area}</td>
                    <td className="num">{family.members}</td>
                    <td>
                      <StatusBadge status={family.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
