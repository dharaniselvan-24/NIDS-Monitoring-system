import subprocess

# Open alert file
alert_file = open("snort_alerts.txt", "a")

# Run Snort command
command = [
    "sudo",
    "snort",
    "-i",
    "eth0",
    "-R",
    "/etc/snort/rules/local.rules",
    "-A",
    "alert_fast"
]

process = subprocess.Popen(
    command,
    stdout=subprocess.PIPE,
    stderr=subprocess.STDOUT,
    text=True
)

print("Snort Monitoring Started...")

# Read live output
for line in process.stdout:

    print(line.strip())

    # Save only detected alerts
    if "Detected" in line:

        alert_file.write(line)
        alert_file.flush()