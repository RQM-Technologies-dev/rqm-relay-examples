"""Compare local Claude usage CSV snapshots taken seven data days apart.

Pass exports oldest first. Keep QA dates in a separate log. These are aggregate
accounts including testers. Never infer retention from overlapping totals.
"""
import argparse
import csv
from datetime import date, timedelta


def snapshot(path):
    with open(path, encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))
    metrics = {r["metric"]: r["value"] for r in rows if r["section"] in ("range", "totals")}
    end = date.fromisoformat(metrics["data_through"])
    if date.fromisoformat(metrics["from"]) > end - timedelta(days=6):
        raise ValueError("Include at least seven complete days")
    return end, int(metrics["active_accounts_7d"]), int(metrics["new_accounts_cumulative"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("exports", nargs="+")
    previous = None
    for path in parser.parse_args().exports:
        end, active, cumulative = snapshot(path)
        new = "baseline"
        if previous:
            if end - previous[0] != timedelta(days=7) or cumulative < previous[1]:
                parser.error("Use consecutive weekly snapshots with consistent cumulative totals")
            new = cumulative - previous[1]
        print(f"Week through {end} UTC | active accounts {active} | new or reactivated {new}")
        previous = end, cumulative
    print("Includes internal testing. Seven-day retention requires separate cohort data.")
