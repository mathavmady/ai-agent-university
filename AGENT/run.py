import json
import os
import sys

from dotenv import load_dotenv
load_dotenv()

from agent_manager import AgentManagerAgent
from query_agent import QueryAgent

API_KEY = os.getenv("GOOGLE_API_KEY")

if not API_KEY:
    print("GOOGLE_API_KEY missing")
    sys.exit(1)

MODEL = "gemini-2.5-flash-lite"

agent_manager = AgentManagerAgent(api_key=API_KEY, model=MODEL)
query_agent = QueryAgent(api_key=API_KEY, model=MODEL)

def create_agent():

    purpose = input("\nAgent purpose: ")

    result = agent_manager.create_agent(purpose)

    print("\nAgent Created:\n")
    print(json.dumps(result, indent=2))

    return result["agent"]


def query_agent_flow(agent):

    query = input("\nUser Query: ")

    result = query_agent.process_query(
        agent_name=agent["agentName"],
        domain=agent["domain"],
        allowed_actions=agent["allowedActions"],
        system_prompt=agent["systemPrompt"],
        user_query=query
    )

    print("\nLLM Response:\n")

    print("Intent:")
    print(result.get("intent"))

    print("\nSQL Query:")
    print(result.get("query"))

    print("\nExplanation:")
    print(result.get("explanation"))

    print("\nRaw JSON:")
    print(json.dumps(result, indent=2))


def main():

    agent = None

    while True:

        print("\n1. Create Agent")
        print("2. Query Agent")
        print("0. Exit")

        choice = input("\nChoice: ")

        if choice == "1":
            agent = create_agent()

        elif choice == "2":

            if not agent:
                print("Create agent first")
                continue

            query_agent_flow(agent)

        elif choice == "0":
            break


if __name__ == "__main__":
    main()