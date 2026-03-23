"use client";

import { useState } from "react";
import {
  Div,
  Title,
  Button,
  SimpleCell,
  Search,
  Flex,
  FormItem,
  Input,
  FormLayoutGroup,
  ModalRoot,
  ModalPage,
  ModalPageHeader,
  Spacing,
  Placeholder,
  Avatar,
} from "@vkontakte/vkui";
import { Icon28UsersOutline, Icon28AddOutline } from "@vkontakte/icons";

interface Client {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  notes: string;
}

export function ClientsContent() {
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ fullName: "", phone: "", address: "", notes: "" });

  const handleAdd = () => {
    if (!form.fullName) return;
    setClients((prev) => [...prev, { id: crypto.randomUUID(), ...form }]);
    setForm({ fullName: "", phone: "", address: "", notes: "" });
    setModalOpen(false);
  };

  const filtered = clients.filter(
    (c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-client" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-client" header={<ModalPageHeader>Add Client</ModalPageHeader>}>
        <FormLayoutGroup>
          <FormItem top="Full Name">
            <Input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Client name"
            />
          </FormItem>
          <FormItem top="Phone">
            <Input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+998 90 123 45 67"
            />
          </FormItem>
          <FormItem top="Address">
            <Input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Address"
            />
          </FormItem>
          <FormItem top="Notes">
            <Input
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Additional notes"
            />
          </FormItem>
          <FormItem>
            <Button size="l" stretched onClick={handleAdd}>
              Add Client
            </Button>
          </FormItem>
        </FormLayoutGroup>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16 }}>
        <Title level="2">Clients</Title>
        <Button before={<Icon28AddOutline />} size="m" onClick={() => setModalOpen(true)}>
          Add Client
        </Button>
      </Flex>

      <Search value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search clients..." />

      {filtered.length === 0 ? (
        <Placeholder icon={<Icon28UsersOutline width={56} height={56} />} title="No clients yet">
          Add your first client to track their purchases.
        </Placeholder>
      ) : (
        filtered.map((client) => (
          <SimpleCell
            key={client.id}
            before={<Avatar size={40} initials={client.fullName.charAt(0)} />}
            subtitle={[client.phone, client.address].filter(Boolean).join(" · ")}
          >
            {client.fullName}
          </SimpleCell>
        ))
      )}
    </Div>
  );
}
