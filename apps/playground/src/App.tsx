import { Fragment } from 'react'
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

function App() {
  const items = [
    {
      "id": 1,
      "label": "Jhon",
    },
    {
      "id": 2,
      "label": "Mary",
    },
    {
      "id": 3,
      "label": "Jophn",
    },
    {
      "id": 4,
      "label": "Alice",
    },
    {
      "id": 5,
      "label": "Bob",
    },
    {
      "id": 6,
      "label": "Charlie",
    },
    {
      "id": 7,
      "label": "David",
    },
    {
      "id": 8,
      "label": "Emma",
    },
    {
      "id": 9,
      "label": "Frank",
    },
    {
      "id": 10,
      "label": "Grace",
    },
    {
      "id": 11,
      "label": "Henry",
    },
    {
      "id": 12,
      "label": "Iris",
    },
    {
      "id": 13,
      "label": "Jack",
    },
    {
      "id": 14,
      "label": "Kate",
    },
    {
      "id": 15,
      "label": "Liam",
    },
    {
      "id": 16,
      "label": "Mia",
    },
    {
      "id": 17,
      "label": "Noah",
    },
    {
      "id": 18,
      "label": "Olivia",
    },
    {
      "id": 19,
      "label": "Peter",
    },
    {
      "id": 20,
      "label": "Quinn",
    },
    {
      "id": 21,
      "label": "Rachel",
    },
    {
      "id": 22,
      "label": "Sam",
    },
    {
      "id": 23,
      "label": "Tina",
    },
    {
      "id": 24,
      "label": "Uma",
    },
    {
      "id": 25,
      "label": "Victor",
    },
    {
      "id": 26,
      "label": "Wendy",
    },
    {
      "id": 27,
      "label": "Xander",
    },
    {
      "id": 28,
      "label": "Yara",
    },
    {
      "id": 29,
      "label": "Zack",
    },
    {
      "id": 30,
      "label": "Amy",
    },
    {
      "id": 31,
      "label": "Ben",
    },
    {
      "id": 32,
      "label": "Clara",
    },
    {
      "id": 33,
      "label": "Daniel",
    },
    {
      "id": 34,
      "label": "Eva",
    },
    {
      "id": 35,
      "label": "Felix",
    },
    {
      "id": 36,
      "label": "Gina",
    },
    {
      "id": 37,
      "label": "Harry",
    },
    {
      "id": 38,
      "label": "Ivy",
    },
    {
      "id": 39,
      "label": "James",
    },
    {
      "id": 40,
      "label": "Karen",
    },
    {
      "id": 41,
      "label": "Leo",
    },
    {
      "id": 42,
      "label": "Maya",
    },
    {
      "id": 43,
      "label": "Nick",
    },
    {
      "id": 44,
      "label": "Oscar",
    },
    {
      "id": 45,
      "label": "Paula",
    },
    {
      "id": 46,
      "label": "Quincy",
    },
    {
      "id": 47,
      "label": "Rose",
    },
    {
      "id": 48,
      "label": "Steve",
    },
    {
      "id": 49,
      "label": "Tracy",
    },
    {
      "id": 50,
      "label": "Ursula",
    },
    {
      "id": 51,
      "label": "Vince",
    },
    {
      "id": 52,
      "label": "Willow",
    },
    {
      "id": 53,
      "label": "Xavier",
    },
  ]

  return (
    <div style={{ padding: "16px" }}>
      <form>
        <div style={{ width: "50%", overflowY: "auto", height: "370px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {items.map((item) => (
              <Fragment key={item.id}>
                {/*-----> comment the line below */}
                <div style={{ display: "flex", color: "black" }}>
                  <CheckboxPrimitive.Root
                    data-slot="checkbox"
                    style={{
                      borderWidth: "1px",
                      borderStyle: "solid",
                      width: "20px",
                      height: "20px",
                    }}
                  >
                    <CheckboxPrimitive.Indicator data-slot="checkbox-indicator">
                      <CheckIcon style={{ width: "12px", height: "12px" }} />
                    </CheckboxPrimitive.Indicator>
                  </CheckboxPrimitive.Root>
                  {item.label}
                  {/*-----> comment the line below */}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </form>
    </div>
  )
}

export default App
