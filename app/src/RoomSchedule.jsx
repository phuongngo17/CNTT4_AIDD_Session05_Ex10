import {useEffect, useState} from 'react';
import {formatDate} from './MyBookings.jsx';

// Màn chỉ xem: chỉ gửi GET, không có nút đặt/sửa/hủy.
export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRooms(data);
        if (data.length > 0) setRoomId(String(data[0].id));
        else setLoading(false);
      })
      .catch(() => {
        if (active) {
          setError('Không tải được danh sách phòng');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Tải lại mỗi lần đổi phòng để lễ tân luôn thấy lịch mới nhất.
  useEffect(() => {
    if (!roomId) return;
    let active = true;
    setLoading(true);
    setError('');
    // API đã bỏ lịch hủy và xếp theo ngày rồi giờ; chỉ cần lọc theo phòng.
    fetch('/api/bookings')
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data.filter((booking) => String(booking.roomId) === roomId));
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('Không tải được lịch của phòng');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [roomId]);

  if (rooms.length === 0) {
    if (loading) return <p className="status-text">Đang tải danh sách phòng...</p>;
    if (error) return <p className="error-text">{error}</p>;
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Lịch theo phòng">
      <label>
        Phòng
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>
      {loading ? (
        <p className="status-text">Đang tải lịch của phòng...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div>
                <h2 className="booking-title">{booking.title}</h2>
                <p className="booking-room">Người đặt: {booking.owner}</p>
                <p className="booking-time">
                  {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
