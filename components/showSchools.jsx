
import useSWR from 'swr';

const fetcher = url => fetch(url).then(r => r.json());

export default function ShowSchools() {
  const { data, error } = useSWR('/api/getSchools', fetcher);

  if (error) return <div className="container py-4">Failed to load</div>;
  if (!data) return <div className="container py-4">Loading...</div>;

  return (
    <div className="container py-4">
      <h1>Schools</h1>
      <div className="row">
        {data.map(s => (
          <div key={s.id} className="col-12 col-sm-6 col-md-4 mb-4">
            <div className="card h-100">
              <img src={s.image || '/placeholder.png'} className="card-img-top" style={{height: 200, objectFit: 'cover'}} alt={s.name} />
              <div className="card-body">
                <h5 className="card-title">{s.name}</h5>
                <p className="card-text">{s.address}</p>
                <p className="text-muted">{s.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
