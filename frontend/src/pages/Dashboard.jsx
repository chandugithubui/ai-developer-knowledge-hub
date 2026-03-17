const Dashboard = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h1 className="text-center">Welcome to Dashboard</h1>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-8 mx-auto text-center">
                  <h3 className="mb-4">Your AI Development Resources</h3>
                  <p className="lead">
                    This is your personal hub for AI development knowledge and resources.
                  </p>
                  <div className="row mt-5">
                    <div className="col-md-4 mb-4">
                      <div className="card h-100">
                        <div className="card-body">
                          <h5 className="card-title">Documentation</h5>
                          <p className="card-text">
                            Access comprehensive AI development documentation and guides.
                          </p>
                          <button className="btn btn-outline-primary">Coming Soon</button>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 mb-4">
                      <div className="card h-100">
                        <div className="card-body">
                          <h5 className="card-title">Code Examples</h5>
                          <p className="card-text">
                            Browse through curated AI code examples and implementations.
                          </p>
                          <button className="btn btn-outline-primary">Coming Soon</button>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 mb-4">
                      <div className="card h-100">
                        <div className="card-body">
                          <h5 className="card-title">Learning Paths</h5>
                          <p className="card-text">
                            Follow structured learning paths for AI development.
                          </p>
                          <button className="btn btn-outline-primary">Coming Soon</button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5">
                    <h4>Quick Stats</h4>
                    <div className="row">
                      <div className="col-md-3">
                        <div className="card text-center">
                          <div className="card-body">
                            <h2 className="text-primary">0</h2>
                            <p className="card-text">Resources Saved</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card text-center">
                          <div className="card-body">
                            <h2 className="text-success">0</h2>
                            <p className="card-text">Completed</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card text-center">
                          <div className="card-body">
                            <h2 className="text-warning">0</h2>
                            <p className="card-text">In Progress</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card text-center">
                          <div className="card-body">
                            <h2 className="text-info">0</h2>
                            <p className="card-text">Bookmarked</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard