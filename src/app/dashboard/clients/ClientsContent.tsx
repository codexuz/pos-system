"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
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
  Spinner,
} from "@vkontakte/vkui";
import { Icon28UsersOutline, Icon28AddOutline } from "@vkontakte/icons";
import { createClient } from "@/app/actions/clients";

interface Client {
  id: string;
  fullName: string;
  phone: string | null;
  address: string | null;
  notes: string | null;
}

interface ClientsContentProps {
  initialClients: Client[];
}

export function ClientsContent({ initialClients }: ClientsContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = initialClients.filter(
    (c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      (c.phone && c.phone.includes(search))
  );

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await createClient(formData);
      if (!result.error) {
        setModalOpen(false);
        router.refresh();
      }
    });
  };

  const modal = (
    <ModalRoot activeModal={modalOpen ? "add-client" : null} onClose={() => setModalOpen(false)}>
      <ModalPage id="add-client" header={<ModalPageHeader>Add Client</ModalPageHeader>}>
        <form action={handleSubmit}>
          <FormLayoutGroup>
            <FormItem top="Full Name">
              <Input name="fullName" placeholder="Client name" required />
            </FormItem>
            <FormItem top="Phone">
              <Input name="phone" placeholder="+998 90 123 45 67" />
            </FormItem>
            <FormItem top="Address">
              <Input name="address" placeholder="Address" />
            </FormItem>
            <FormItem top="Notes">
              <Input name="notes" placeholder="Additional notes" />
            </FormItem>
            <FormItem>
              <Button size="l" stretched type="submit" disabled={isPending}>
                {isPending ? <Spinner size="s" /> : "Add Client"}
              </Button>
            </FormItem>
          </FormLayoutGroup>
        </form>
        <Spacing size={16} />
      </ModalPage>
    </ModalRoot>
  );

  return (
    <Div>
      {modal}
      <Flex align="center" justify="space-between" style={{ marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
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
