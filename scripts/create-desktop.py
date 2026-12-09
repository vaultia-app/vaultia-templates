#!/usr/bin/env python3
"""Compose a standalone desktop example from the three registered templates."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IGNORE = shutil.ignore_patterns("node_modules", ".turbo", "out", "dist", ".git", "pnpm-lock.yaml", "__pycache__")

def create(destination: Path) -> None:
    destination = destination.resolve()
    if destination.exists():
        raise FileExistsError(f"Destination already exists: {destination}")
    if destination.is_relative_to(ROOT / "src"):
        raise ValueError("Destination must be outside the template registry")
    shutil.copytree(ROOT / "src/desktop/electron-turbo-fsd", destination, ignore=IGNORE)
    for source, target in [
        ("frontend/base-ui-react-kit", "ui"),
        ("desktop/desktop-ui-react-kit", "desktop-ui"),
    ]:
        folder = destination / "packages" / target
        shutil.rmtree(folder)
        shutil.copytree(ROOT / "src" / source, folder, ignore=IGNORE)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    create(parser.parse_args().destination)
