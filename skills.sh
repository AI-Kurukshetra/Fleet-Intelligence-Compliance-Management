#!/bin/bash

# Skill 1: Check for missing features
# Use this to see what you haven't built yet.
function check_progress() {
  codex "Look at all files in the /requirements folder and compare them to my current code. Tell me exactly which features are still missing."
}

# Skill 2: Build a specific module
# Use this to build one piece at a time.
function build_feature() {
  codex "Read the requirement for $1 in the requirements folder and write the code for it. Ensure it follows FMCSA compliance standards."
}

# Skill 3: Technical Documentation
# Use this to explain what you've built so far.
function explain_project() {
  codex "Summarize the current state of this Fleet Management project for a non-technical owner."
}