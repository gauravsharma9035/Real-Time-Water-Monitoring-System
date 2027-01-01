import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const LeafletMap = ({ filter }) => {
    const [waterBodies, setWaterBodies] = useState([]);
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/water-bodies")
            .then(res => res.json())
            .then(data => {
                const cleaned = data
                    .filter(w => w && w.lat != null && w.lng != null)
                    .map(w => ({
                        ...w,
                        lat: Number(w.lat),
                        lng: Number(w.lng)
                    }))
                    .filter(w =>
                        Number.isFinite(w.lat) &&
                        Number.isFinite(w.lng)
                    );
                setWaterBodies(cleaned);
            });

        fetch("http://localhost:8080/api/complaints")
            .then(res => res.json())
            .then(data => {
                setComplaints(data);
            })
            .catch(err => console.error("Failed to fetch complaints on map:", err));
    }, []);

    const geolocatedComplaints = useMemo(() => {
        return complaints.map((c, index) => {
            // Find a water body with matching name
            const match = waterBodies.find(w => 
                w.name?.toLowerCase().includes(c.location?.toLowerCase()) ||
                c.location?.toLowerCase().includes(w.name?.toLowerCase())
            );

            let lat, lng;
            if (match) {
                lat = match.lat;
                lng = match.lng;
            } else {
                // Generates coordinates near Indore center [22.7196, 75.8577] with slight offset to avoid overlaps
                const offset = (index * 0.007) % 0.03 - 0.015;
                lat = 22.7196 + offset;
                lng = 75.8577 + ((index * 0.005) % 0.03 - 0.015);
            }

            return {
                id: c.id || c.complaintId || index,
                complaintId: c.complaintId,
                userName: c.userName,
                location: c.location,
                issueType: c.issueType,
                description: c.description,
                severity: c.severity,
                status: c.status?.toLowerCase(),
                timestamp: c.timestamp,
                lat,
                lng,
                isComplaint: true
            };
        });
    }, [complaints, waterBodies]);

    const filteredItems = useMemo(() => {
        if (filter === 'complaints') {
            return geolocatedComplaints.filter(c => c.status !== 'resolved');
        }
        if (filter === 'resolved_complaints') {
            return geolocatedComplaints.filter(c => c.status === 'resolved');
        }

        // Otherwise we are displaying water bodies
        return waterBodies.filter(item => {
            if (filter === 'all') return true;
            if (filter === 'safe') return item.type === 'lake' || item.type === 'river';
            if (filter === 'polluted') return item.type === 'pond' || item.type === 'reservoir';
            return false;
        });
    }, [waterBodies, geolocatedComplaints, filter]);

    return (
        <MapContainer
            center={[22.7196, 75.8577]}
            zoom={11}
            style={{ height: "100%", width: "100%" }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredItems.map((item, i) => {
                if (item.isComplaint) {
                    const isResolved = item.status === 'resolved';
                    return (
                        <CircleMarker
                            key={`complaint-${item.id}-${i}`}
                            center={[item.lat, item.lng]}
                            radius={8}
                            color="white"
                            fillColor={isResolved ? "#10b981" : "#f97316"}
                            fillOpacity={0.9}
                        >
                            <Popup>
                                <div style={{ minWidth: 150 }}>
                                    <h4 style={{ margin: '0 0 5px 0', fontSize: '1rem', color: isResolved ? '#10b981' : '#f97316' }}>
                                        {isResolved ? '✓ Resolved Complaint' : '⚠ Active Complaint'}
                                    </h4>
                                    <b>ID:</b> {item.complaintId}<br />
                                    <b>User:</b> {item.userName}<br />
                                    <b>Location:</b> {item.location}<br />
                                    <b>Issue:</b> {item.issueType}<br />
                                    <b>Severity:</b> <span style={{ textTransform: 'capitalize' }}>{item.severity}</span><br />
                                    <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        {item.description}
                                    </p>
                                </div>
                            </Popup>
                        </CircleMarker>
                    );
                }

                // Regular Water Body
                return (
                    <CircleMarker
                        key={`waterbody-${item._id}-${i}`}
                        center={[item.lat, item.lng]}
                        radius={6}
                        color="white"
                        fillColor={
                            item.type === "lake" ? "#10b981" :
                            item.type === "river" ? "#3b82f6" :
                            item.type === "pond" ? "#f59e0b" :
                            "#ef4444"
                        }
                        fillOpacity={0.9}
                    >
                        <Popup>
                            <b>{item.name}</b><br />
                            <span style={{ textTransform: 'capitalize' }}>{item.type}</span>
                        </Popup>
                    </CircleMarker>
                );
            })}
        </MapContainer>
    );
};

export default LeafletMap;