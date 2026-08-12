import { useRef, useState } from "react";
import Disclosure from "./playground/Disclosure";
import Tabs from "./playground/Tabs";
import Modal from "./playground/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModalButtonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <main>
      <h1>Accessible Components Playground</h1>

      <Disclosure />

      <Tabs />

      <section>
        <h2>Modal Dialog</h2>

        <button
          ref={openModalButtonRef}
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Open modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          triggerRef={openModalButtonRef}
        />
      </section>
    </main>
  );
}

export default App;