"""Regenerates questions-data.js, flashcards-data.js, and acronyms-data.js from their JSON sources.

Run this any time Questions.json, Flashcards.json, or Acronyms.json is edited:
    python build_data.py

The quiz app loads the generated .js files directly (plain <script> tags) instead
of fetching the JSON via AJAX, so the app works by just double-clicking
index.html - no local web server required (browsers block fetch() of local
files opened via file://).
"""
import json
import re
import sys


def assign_card_ids(src, prefix, case_sensitive=False):
    """Give every card a stable, unique "id" (e.g. fc-0001).

    Study progress is saved per card id, so ids must never change or be reused.
    Cards added without an id get the next free number, and the JSON source is
    rewritten with the new ids. Duplicate ids stop the build.
    """
    with open(src, encoding="utf-8") as f:
        data = json.load(f)
    pattern = re.compile(rf"^{prefix}-(\d+)$")
    seen = {}
    missing = []
    for section, v in data.items():
        for card in v["cards"]:
            cid = card.get("id")
            if cid is None:
                missing.append(card)
                continue
            if cid in seen:
                sys.exit(f"{src}: duplicate card id '{cid}' in '{section}' (also in '{seen[cid]}').")
            seen[cid] = section
    # The same question twice in one deck is ambiguous: remove true duplicates,
    # or reword the question so its context makes it unique.
    by_question = {}
    for section, v in data.items():
        for card in v["cards"]:
            # Acronyms compare case-sensitively: SoC (System on a Chip) and SOC
            # (Security Operations Center) are different cards.
            q = card["q"] if case_sensitive else card["q"].lower()
            key = re.sub(r"[^A-Za-z0-9+/.]", "", q)
            if key in by_question:
                sys.exit(f"{src}: duplicate question '{card['q']}' in '{section}' (also in '{by_question[key]}'). "
                         "Remove one, or reword it so it's unique.")
            by_question[key] = section
    if missing:
        nums = [int(m.group(1)) for m in map(pattern.match, seen) if m]
        nxt = max(nums, default=0) + 1
        for card in missing:
            # Rebuild the dict so "id" is listed first in the JSON
            new = {"id": f"{prefix}-{nxt:04d}", **card}
            card.clear()
            card.update(new)
            nxt += 1
        with open(src, "w", encoding="utf-8", newline="\n") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            f.write("\n")
        print(f"Assigned {len(missing)} new card id(s) in {src}.")


def write_js(src, dest, var_name):
    with open(src, encoding="utf-8") as f:
        data = json.load(f)
    with open(dest, "w", encoding="utf-8") as f:
        f.write(f"// AUTO-GENERATED from {src} by build_data.py - do not edit directly\n")
        f.write(f"window.{var_name} = ")
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write(";\n")
    return data


quiz = write_js("Questions.json", "questions-data.js", "QUIZ_DATA")
total = sum(len(v["questions"]) + len(v.get("bonusQuestions", [])) for v in quiz.values())
print(f"Wrote questions-data.js: {len(quiz)} sections, {total} questions.")

assign_card_ids("Flashcards.json", "fc")
cards = write_js("Flashcards.json", "flashcards-data.js", "FLASHCARD_DATA")
total = sum(len(v["cards"]) for v in cards.values())
print(f"Wrote flashcards-data.js: {len(cards)} sections, {total} cards.")

assign_card_ids("Acronyms.json", "ac", case_sensitive=True)
acr = write_js("Acronyms.json", "acronyms-data.js", "ACRONYM_DATA")
total = sum(len(v["cards"]) for v in acr.values())
print(f"Wrote acronyms-data.js: {len(acr)} sections, {total} acronyms.")
