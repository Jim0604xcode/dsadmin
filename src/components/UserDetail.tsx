import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`${apiUrl}/admin/get_approval_user/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data.data[0]);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>加載中...</div>;
  if (!user) return <div>未找到用戶資料</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>用戶詳情</h2>
      <p>
        <strong>approval_status:</strong> {user.approval_status}
      </p>
      <p>
        <strong>user_id:</strong> {user.user_id}
      </p>
      <p>
        <strong>death_time:</strong> {user.death_time}
      </p>
      <p>
        <strong>death_certificate:</strong>{" "}
        <img src={user.death_certificate} alt="death_certificate" />
      </p>
      <p>
        <strong>id_card_copy:</strong>{" "}
        <img src={user.id_card_copy} alt="id_card_copy" />
      </p>
      <p>
        <strong>inheritor_id_proof:</strong>{" "}
        <img src={user.inheritor_id_proof} alt="inheritor_id_proof" />
      </p>
      <p>
        <strong>relationship_proof:</strong>{" "}
        <img src={user.relationship_proof} alt="relationship_proof" />
      </p>
      <p>
        <strong>product_id:</strong> {user.product_id}
      </p>
      <p>
        <strong>payment_status:</strong> {user.payment_status}
      </p>
    </div>
  );
}
