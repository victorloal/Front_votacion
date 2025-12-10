/** @format */

import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Toggle } from "../components/ui/Toggle";
import { Section, Column, Row, Item } from "../components/layout/Section";
import { H2 } from "../components/ui/H2";
import { Textarea } from "../components/ui/Textarea";
import ExcelUploader from "../components/layout/ExcelUploader";
import { electionService } from "../services/electionService";
import api from "../services/api";
import { Form } from "../components/ui/Form";

export default function CreateElection() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [voters, setVoters] = useState<any[]>([]);
  const [authoritiesRows, setAuthoritiesRows] = useState<any[]>([]);
  const [encrypted, setencrypted] = useState(false);
  const [anonymous, setanonymous] = useState(false);
  const [authorities, setauthorities] = useState(false);

  const formatDateForBackend = (date: string | number | Date) => {
    // date = "2025-01-10T14:22"
    return new Date(date).toISOString(); // convierte a 2025-01-10T14:22:00.000Z
  };

  const [form, setForm] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: "",
    encrypted: false,
    anonymous: false,
    status_id: 1,
  });

    const updateForm = (key: string, value: any) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
    start_date: formatDateForBackend(form.start_date),
  end_date: formatDateForBackend(form.end_date),
        encrypted,
        anonymous,
        candidates,
        voters,
        authorities: authorities ? authoritiesRows : [],
      };

      console.log("Payload enviado:", payload);

      await api.post("/election", payload);

      alert("Elección creada correctamente ✔");

    } catch (error) {
      console.error(error);
      alert("Error creando la elección ❌");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
        <H2 className="text-center p-5">Crear Elección</H2>
        <Section className="flex-col" title="Datos de la elección">
          <Row>
            <Item title="Nombre" className="flex-col">
              <Input
                placeholder="Nombre"
                type="text"
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
              />
            </Item>

            <Item title="Fecha de inicio" className="flex-col">
              <Input
                type="datetime-local"
                value={form.start_date}
                onChange={(e) => updateForm("start_date", e.target.value)}
              />
            </Item>

            <Item title="Fecha de Finalización" className="flex-col">
              <Input
                type="datetime-local"
                value={form.end_date}
                onChange={(e) => updateForm("end_date", e.target.value)}
              />
            </Item>
          </Row>

          <Column>
            <Item title="Descripción" className="flex-row flex-initial">
              <Textarea
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
              />
            </Item>

            <Item title="Encriptada" className="flex-row">
              <Toggle checked={encrypted} onChange={setencrypted} />
            </Item>

            <Item title="Anónima" className="flex-row">
              <Toggle checked={anonymous} onChange={setanonymous} />
            </Item>

            <Item title="Autoridades Electorales" className="flex-row">
              <Toggle checked={authorities} onChange={setauthorities} />
            </Item>
          </Column>
        </Section>

        <Section title="Cargar Excel de Candidatos">
          <ExcelUploader label="" onDataLoaded={setCandidates} />
        </Section>

        <Section title="Cargar Excel de Votantes">
          <ExcelUploader label="" onDataLoaded={setVoters} />
        </Section>

        {authorities && (
          <Section title="Cargar Excel de Autoridades Electorales">
            <ExcelUploader label="" onDataLoaded={setAuthoritiesRows} />
          </Section>
        )}

        <Button className="text-xl mt-4">
          Crear Elección
        </Button>
    </Form>
  );
}
