from fastapi import FastAPI
import psutil

app = FastAPI()

@app.get("/system/cpu")
def get_cpu_usage():
    return {"cpu_percent": psutil.cpu_percent(interval=1)}


from fastapi import FastAPI
import psutil
import time
import os

app = FastAPI()

@app.get("/system/cpu")
def get_cpu_usage():
    return {"cpu_percent": psutil.cpu_percent(interval=1)}

@app.get("/system/ram")
def get_ram_usage():
    mem = psutil.virtual_memory()
    return {
        "total": mem.total,
        "used": mem.used,
        "percent": mem.percent
    }

@app.get("/system/disk")
def get_disk_usage():
    disk = psutil.disk_usage('/')
    return {
        "total": disk.total,
        "used": disk.used,
        "percent": disk.percent
    }

@app.get("/system/network")
def get_network_usage():
    net = psutil.net_io_counters()
    return {
        "bytes_sent": net.bytes_sent,
        "bytes_recv": net.bytes_recv
    }

@app.get("/system/uptime")
def get_uptime():
    boot_time = psutil.boot_time()
    uptime_seconds = time.time() - boot_time
    return {"uptime_seconds": uptime_seconds}

@app.get("/system/load")
def get_load_average():
    if hasattr(os, "getloadavg"):
        load1, load5, load15 = os.getloadavg()
        return {
            "load1": load1,
            "load5": load5,
            "load15": load15
        }
    else:
        return {"error": "Load average not supported on this system"}
