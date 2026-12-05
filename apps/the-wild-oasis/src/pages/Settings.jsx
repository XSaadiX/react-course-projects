import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import UpdateSettingsForm from "../features/settings/UpdateSettingsForm";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import Button from "../ui/Button";
import { resetDb } from "../services/db";

function Settings() {
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);

  function handleReset() {
    resetDb();
    queryClient.invalidateQueries();
    setConfirming(false);
    toast.success("Demo data reset to the course's sample data");
  }

  return (
    <>
      <Row>
        <Heading as="h1">Update hotel settings</Heading>
        <UpdateSettingsForm />
      </Row>
      <Row>
        <Heading as="h2">Demo data</Heading>
        <p>
          Everything in this hosted demo lives in your browser. Reset it to bring
          back the original cabins, guests and bookings, with dates relative to
          today.
        </p>
        <div style={{ display: "flex", gap: "1.2rem" }}>
          {confirming ? (
            <>
              <Button variation="danger" onClick={handleReset}>
                Yes, reset all data
              </Button>
              <Button variation="secondary" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button variation="secondary" onClick={() => setConfirming(true)}>
              Reset demo data
            </Button>
          )}
        </div>
      </Row>
    </>
  );
}

export default Settings;
