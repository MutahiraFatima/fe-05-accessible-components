import { useRef, useState } from "react";

const tabs = [
  {
    id: "html",
    label: "HTML",
    content: "HTML provides the structure of a web page.",
  },
  {
    id: "css",
    label: "CSS",
    content: "CSS controls the appearance and layout of a web page.",
  },
  {
    id: "javascript",
    label: "JavaScript",
    content: "JavaScript adds behaviour and interactivity to web pages.",
  },
];

function Tabs() {
  const [activeTab, setActiveTab] = useState("html");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    }

    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    }

    if (event.key === "Home") {
      nextIndex = 0;
    }

    if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== index) {
      event.preventDefault();
      setActiveTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <section>
      <h2>Tabs</h2>

      <div role="tablist" aria-label="Web development topics">
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${currentTab?.id}-panel`}
        role="tabpanel"
        aria-labelledby={currentTab?.id}
        tabIndex={0}
      >
        <p>{currentTab?.content}</p>
      </div>
    </section>
  );
}

export default Tabs;