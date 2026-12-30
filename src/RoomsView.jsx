import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2027-03-15');
  const [minCapacity, setMinCapacity] = useState('');
  const [capacityError, setCapacityError] = useState('');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    // Không gọi API nếu có lỗi validation
    if (capacityError) {
      setLoading(false);
      return;
    }

    const url = minCapacity
      ? `/api/rooms?date=${encodeURIComponent(date)}&minCapacity=${encodeURIComponent(minCapacity)}`
      : `/api/rooms?date=${encodeURIComponent(date)}`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.error || 'Không tải được danh sách phòng');
          });
        }
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setRooms(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date, minCapacity, capacityError]);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="filter-bar">
        <DateField
          value={date}
          onChange={setDate}
          prefix="Ngày: "
          className="date-pill"
          ariaLabel="Lọc theo ngày"
        />
        <div className="capacity-filter">
          <label htmlFor="minCapacity" className="filter-label">Số người:</label>
          <input
            id="minCapacity"
            type="text"
            value={minCapacity}
            disabled={loading}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '') {
                setMinCapacity('');
                setCapacityError('');
              } else if (/^\d+$/.test(value)) {
                setMinCapacity(value);
                setCapacityError('');
              } else {
                setMinCapacity(value);
                setCapacityError('Vui lòng nhập số nguyên dương (không nhập chữ hoặc số âm)');
              }
            }}
            className="capacity-input"
            placeholder="Để trống để hiện tất cả"
            aria-label="Lọc theo số người"
          />
          {capacityError && <span className="feedback error">{capacityError}</span>}
        </div>
      </div>

      {error && <p className="feedback error">{error}</p>}

      {loading ? (
        <p className="muted-text">Đang tải danh sách phòng...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const slots = room.bookedSlots || [];
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                <div className="slot-list">
                  {slots.length === 0 ? (
                    <p className="slot-empty">Còn trống cả ngày</p>
                  ) : (
                    slots.map((slot, index) => (
                      <p key={`${slot.startTime}-${slot.endTime}-${index}`} className="slot-booked">
                        {slot.startTime}–{slot.endTime} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), date)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
